# キャラの部品の絵と設定を「まとめファイル」にする（2026-12-03 くりた「いろいろ読み込みがアプリだとめちゃくちゃ悪い」→「やってみて」）
#   アプリ（スマホの中の WebView）は、保存してある物でも、いっせいに数十こ頼むと1こに数秒かかる。部品の絵は約1500まい、設定（manifest.json・wear.json・catalog.json）は約40こあるので、
#   ・絵はフォルダごとに1つ：app/packs/p_<中身の印>.bin ＝ 'TQP1' ＋ 目次の長さ（4バイト）＋ 目次（JSON：[[ファイル名, 長さ], …]）＋ png のつなぎ合わせ
#   ・設定はぜんぶで1つ：app/packs/j_<中身の印>.json ＝ { "<app からのパス>": 中身, … }
#   ・小さな目次：app/packs/index.json ＝ { "dirs": { "<app からのフォルダ>": "p_….bin" }, "json": "j_….json" }
#   公開（.github/workflows/pages.yml）のたびに GitHub の上で作る。新しい絵や服を足しても、何もしなくてよい。
#   中身が変わったまとめだけ名前（印）が変わるので、アプリは変わったまとめだけ読みなおす。
# 手もとで見るとき：python .github/scripts/make_packs.py app（手もとの開発サーバーは、まとめがあればまとめから読むので、ためしたら app/packs/ を消す）
import hashlib, json, os, struct, sys
root = sys.argv[1] if len(sys.argv) > 1 else 'app'
SRC = 'assets/sotai2/d2'   # まとめる所（この下の、フォルダごと）
out = os.path.join(root, 'packs')
os.makedirs(out, exist_ok=True)
for f in os.listdir(out):
    if (f.startswith('p_') and f.endswith('.bin')) or (f.startswith('j_') and f.endswith('.json')):
        os.remove(os.path.join(out, f))
dirs, data, n_files, total = {}, {}, 0, 0
for d, ds, fs in os.walk(os.path.join(root, SRC)):
    ds.sort()
    rel_d = os.path.relpath(d, root).replace(os.sep, '/')
    for f in sorted(fs):
        if f.endswith('.json'):
            try: data[f'{rel_d}/{f}'] = json.load(open(os.path.join(d, f), encoding='utf-8'))
            except Exception: pass
    pngs = sorted(f for f in fs if f.endswith('.png') and not f.startswith('.'))
    if not pngs:
        continue
    blobs = [open(os.path.join(d, f), 'rb').read() for f in pngs]
    head = json.dumps([[f[:-4], len(b)] for f, b in zip(pngs, blobs)], ensure_ascii=False, separators=(',', ':')).encode('utf-8')
    body = b'TQP1' + struct.pack('<I', len(head)) + head + b''.join(blobs)
    name = 'p_' + hashlib.sha1(body).hexdigest()[:12] + '.bin'
    open(os.path.join(out, name), 'wb').write(body)
    dirs[rel_d] = name
    n_files += len(pngs); total += len(body)
jb = json.dumps(data, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
jname = 'j_' + hashlib.sha1(jb).hexdigest()[:12] + '.json'
open(os.path.join(out, jname), 'wb').write(jb)
open(os.path.join(out, 'index.json'), 'w', encoding='utf-8').write(json.dumps({'dirs': dirs, 'json': jname}, ensure_ascii=False, separators=(',', ':')))
print(n_files, 'files ->', len(dirs), 'packs', total // 1024, 'KB;', len(data), 'json ->', jname, len(jb) // 1024, 'KB; index', os.path.getsize(os.path.join(out, 'index.json')) // 1024, 'KB')
