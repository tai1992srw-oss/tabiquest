# しくみのファイル（app/js/）を、公開用にまとめる（app/jsb/）。公開（.github/workflows/pages.yml）のたびに GitHub の上で作る。
#   2026-12-03：アプリで js 27こを1つずつ読むと遅い → esbuild でまとめる。
#   2026-12-04 くりた「起動してから毎回ダウンロードしているようなら、やめてほしい」：
#     前は、部品の名前に中身の印（chunk-XXXX・aoshima-XXXX）が入っていて、共通のコードを1か所直すと、名所ごとの部品162こぜんぶの名前が変わっていた。
#     → 名所のコード（js/scenes/ の、main.js が import('./scenes/○○.js') で読む物）は、まとめずに1つずつちぢめるだけ。名前はそのまま（jsb/scenes/○○.js）。中身も、その名所を直したときだけ変わる。
#     → 本体は、入口をいくつかに分けてまとめる（jsb/app.js・card.js・chara2.js・places.js…）。入口の名前は変わらない。
#     → 共通の部品（esbuild が chunk-XXXX.js と名づける）は、中のいちばん大きいファイルの名前につけかえる（chunk-chara2.js など）。中身を直しても名前が変わらないので、それを読む側のファイルは変わらない。
#   名所のコードは './dotscene.js'・'../card.js' のように、もとの名前で共通の部品を読む。だから、名所が読むファイルは、ぜんぶ「入口」にする（下で自動でひろう）。
#   index.html は jsb/app.js（main.js をまとめた物）を読むように書きかえ、はじめに要る部品をいっせいに読むように modulepreload を足す。
#     main.js のまとめを app.js という名前にするのは、前のしくみの jsb/main.js と名前を分けるため（ブラウザが前の main.js を覚えていて、読みなおしたあとも前のコードが動いたことがあった）。
#   どの版の部品を組み合わせるかは sw.js が一覧（files.json）で決めるので、名前が同じでも、古い本体に新しい部品がまざることはない。
# 手もとで見るとき：app/ を別の所に写して python .github/scripts/build_js.py <写し>（app/ にそのままかけると index.html が書きかわるので、かけない）
import json, os, re, shutil, subprocess, sys
root = sys.argv[1] if len(sys.argv) > 1 else 'app'
out = f'{root}/jsb'
JS = f'{root}/js'
ESBUILD = 'esbuild@0.24.0'
# 入口に足す物：大きなデータ（名所・報酬）を、よく直すコード（chara2.js など）と別の部品にする。jissha.js は、実写を開いたときに読む
EXTRA = ['places.js', 'rewards.js', 'jissha.js']

src = lambda p: open(p, encoding='utf-8').read()
main = src(f'{JS}/main.js')
dyn = sorted(set(re.findall(r"import\('\./scenes/([\w-]+)\.js'\)", main)))          # あとから読む名所
scene_files = sorted(f for f in os.listdir(f'{JS}/scenes') if f.endswith('.js'))
missing = [d for d in dyn if d + '.js' not in scene_files]
if missing: sys.exit(f'main.js が読む名所のファイルがない: {missing}')
shared_scenes = [f for f in scene_files if f[:-3] not in dyn]                       # 名所ではない物（dotscene.js・look.js・photo.js）→ 入口
# 名所が読む、上の階のファイル（'../card.js' など）→ 入口
IMP = re.compile(r"""(?:\bfrom\s*|\bimport\s*\(?\s*)['"](\.{1,2}/[^'"]+)['"]""")
up = set()
for d in dyn:
    for spec in IMP.findall(src(f'{JS}/scenes/{d}.js')):
        p = os.path.normpath(os.path.join('scenes', spec)).replace(os.sep, '/')
        if not p.startswith('scenes/'): up.add(p)
        elif not os.path.exists(f'{JS}/{p}'): sys.exit(f'scenes/{d}.js が読む {spec} がない')
entries = ['main.js'] + sorted(up | set(EXTRA)) + [f'scenes/{f}' for f in shared_scenes]
for e in entries:
    if not os.path.exists(f'{JS}/{e}'): sys.exit(f'入口のファイルがない: {e}')

shutil.rmtree(out, ignore_errors=True)
def esbuild(*args):
    subprocess.run([shutil.which('npx') or 'npx', '--yes', ESBUILD, *args, '--format=esm', '--minify', '--target=es2020', '--log-level=warning'], check=True)
# 1) 名所：1つずつ、ちぢめるだけ（まとめない。import の書き方はそのまま残る）。名所ではない3つもここで出るが、2) が上書きする
esbuild(f'{JS}/scenes/*.js', f'--outdir={out}/scenes')
# 2) 本体：入口ごとにまとめる。'./scenes/○○.js' はまとめずに、そのまま読みに行く（外に出す）
esbuild(*[f'{JS}/{e}' for e in entries], '--bundle', '--splitting', f'--outbase={JS}', f'--outdir={out}', '--external:./scenes/*', f'--metafile={out}/meta.json')

# 3) 共通の部品の名前から、中身の印を外す：chunk-XXXXXXXX.js → chunk-<中のいちばん大きいファイルの名前>.js
meta = json.load(open(f'{out}/meta.json', encoding='utf-8')); os.remove(f'{out}/meta.json')
ren = {}
for o, v in meta['outputs'].items():
    b = os.path.basename(o)
    if not re.fullmatch(r'chunk-[A-Z0-9]{8}\.js', b) or os.path.dirname(os.path.abspath(o)) != os.path.abspath(out): continue
    if not v['inputs']: sys.exit(f'空の部品: {b}')
    big = max(v['inputs'].items(), key=lambda kv: kv[1]['bytesInOutput'])[0]
    ren[b] = 'chunk-' + re.sub(r'[^A-Za-z0-9_]', '_', os.path.splitext(os.path.relpath(big, JS).replace(os.sep, '/'))[0]) + '.js'
if len(set(ren.values())) != len(ren) or any(os.path.exists(f'{out}/{n}') for n in ren.values()): sys.exit(f'部品の名前が重なった: {ren}')
for d, _, fs in os.walk(out):
    for f in fs:
        if not f.endswith('.js'): continue
        p = os.path.join(d, f); t = src(p); t2 = t
        for a, b in ren.items(): t2 = t2.replace(a, b)
        if t2 != t: open(p, 'w', encoding='utf-8', newline='').write(t2)
for a, b in ren.items(): os.rename(f'{out}/{a}', f'{out}/{b}')
os.rename(f'{out}/main.js', f'{out}/app.js')   # 入口。ほかのファイルからは読まれない

# 確かめ：まとめた物の中の「./…」「../…」の読みこみ先が、ぜんぶ jsb の中にあること（なければ公開を止める）
SPEC = re.compile(r"""(?:\bfrom|\bimport)\s*\(?\s*["'](\.{1,2}/[^"']+)["']""")
bad, n = [], 0
for d, _, fs in os.walk(out):
    for f in fs:
        if not f.endswith('.js'): continue
        n += 1
        for spec in SPEC.findall(src(os.path.join(d, f))):
            if not os.path.isfile(os.path.normpath(os.path.join(d, spec))): bad.append((os.path.relpath(os.path.join(d, f), out), spec))
for d in dyn:
    if not os.path.isfile(f'{out}/scenes/{d}.js'): bad.append(('main.js', f'./scenes/{d}.js'))
if not os.path.isfile(f'{out}/app.js'): bad.append(('-', 'app.js'))
if bad: sys.exit(f'読みこみ先がない: {bad[:20]}')

# 4) index.html：jsb/app.js を読む。はじめに要る部品（main.js がそのまま import する物をたどる）を、いっせいに読みはじめる
STATIC = re.compile(r"""(?:\bfrom|\bimport)\s*["'](\.{1,2}/[^"']+)["']""")
seen, todo = [], ['app.js']
while todo:
    f = todo.pop(0)
    if f in seen: continue
    seen.append(f)
    for spec in STATIC.findall(src(f'{out}/{f}')):
        todo.append(os.path.normpath(os.path.join(os.path.dirname(f), spec)).replace(os.sep, '/'))
html = src(f'{root}/index.html')
tag = '<script type="module" src="js/main.js"></script>'
if html.count(tag) != 1: sys.exit('index.html に js/main.js の script がない')
pre = ''.join(f'<link rel="modulepreload" href="jsb/{f}">' + chr(10) for f in seen[1:])
open(f'{root}/index.html', 'w', encoding='utf-8', newline='').write(html.replace(tag, pre + tag.replace('js/main.js', 'jsb/app.js')))
print(n, 'files;', len(dyn), 'scenes; entries:', ' '.join(entries), '; chunks:', ' '.join(sorted(ren.values())), '; preload:', ' '.join(seen[1:]))
