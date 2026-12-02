# キャラの部品の絵を「まとめファイル」にする（2026-12-03 くりた「いろいろ読み込みがアプリだとめちゃくちゃ悪い」→「やってみて」）
#   アプリ（スマホの中の WebView）は、保存してある絵でも1まい読むのに 0.3秒以上かかる。部品の絵は約1500まいあるので、
#   フォルダごとに1つのファイル（中身はただの png のつなぎ合わせ）にして、読む回数を10分の1くらいにする。
#   app/packs/p_<中身の印>.bin と、app/packs/index.json（{ "files": { "<app からのパス>": ["<まとめの名前>", 始まり, 長さ] } }）を作る。
#   公開（.github/workflows/pages.yml）のたびに GitHub の上で作る。新しい絵を足しても、何もしなくてよい。
#   中身が変わったまとめだけ名前（印）が変わるので、アプリは変わったまとめだけ読みなおす。
# 手もとで見るとき：python .github/scripts/make_packs.py app
import hashlib, json, os, sys
root = sys.argv[1] if len(sys.argv) > 1 else 'app'
SRC = ['assets/sotai2/d2']   # まとめる所（この下の、フォルダごと）
out = os.path.join(root, 'packs')
os.makedirs(out, exist_ok=True)
for f in os.listdir(out):
    if f.startswith('p_') and f.endswith('.bin'):
        os.remove(os.path.join(out, f))
index, n_files, n_packs, total = {}, 0, 0, 0
for s in SRC:
    for d, ds, fs in os.walk(os.path.join(root, s)):
        ds.sort()
        pngs = sorted(f for f in fs if f.endswith('.png') and not f.startswith('.'))
        if not pngs:
            continue
        blobs = [open(os.path.join(d, f), 'rb').read() for f in pngs]
        body = b''.join(blobs)
        name = 'p_' + hashlib.sha1(body).hexdigest()[:12] + '.bin'
        open(os.path.join(out, name), 'wb').write(body)
        off = 0
        for f, b in zip(pngs, blobs):
            rel = os.path.relpath(os.path.join(d, f), root).replace(os.sep, '/')
            index[rel] = [name, off, len(b)]
            off += len(b)
        n_files += len(pngs); n_packs += 1; total += len(body)
open(os.path.join(out, 'index.json'), 'w', encoding='utf-8').write(json.dumps({'files': index}, ensure_ascii=False, separators=(',', ':')))
print(n_files, 'files ->', n_packs, 'packs', total // 1024, 'KB')
