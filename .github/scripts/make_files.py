# アプリのファイルの一覧を作る（2026-12-02 くりた「最新版にしたとき、変わった所だけ読みこむようにしたい」）
#   app/files.json ＝ { "made": 時刻, "ver": files.ver と同じ, "files": { "<app からのパス>": "<中身のハッシュ 10字>" } }
#   app/files.ver  ＝ files.json のハッシュ（小さい。SW は毎回これだけ見て、変わったときだけ files.json を読む）
# 公開（.github/workflows/pages.yml）のたびに、GitHub の上で作る。だれがコミットしても一覧がずれない。
# 手もとで見るとき：python .github/scripts/make_files.py app
import hashlib, json, os, sys, time
root = sys.argv[1] if len(sys.argv) > 1 else 'app'
SKIP_DIR = ('lab/', 'vendor/ort/', 'assets/depth/')   # sw.js が保存しない所
SKIP_FILE = {'files.json', 'files.ver', 'sw.js'}
files = {}
for d, ds, fs in os.walk(root):
    ds.sort()
    for f in sorted(fs):
        p = os.path.join(d, f)
        rel = os.path.relpath(p, root).replace(os.sep, '/')
        if rel in SKIP_FILE or rel.startswith(SKIP_DIR) or f.startswith('.'):
            continue
        h = hashlib.sha1(open(p, 'rb').read()).hexdigest()[:10]
        files[rel] = h
ver = hashlib.sha1(json.dumps(files, sort_keys=True).encode()).hexdigest()[:12]
body = json.dumps({'made': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()), 'ver': ver, 'files': files}, ensure_ascii=False, separators=(',', ':'))   # ver：files.ver と同じ。sw.js が、一覧と files.ver が同じ公開の物かを確かめる（2026-12-04）
open(os.path.join(root, 'files.json'), 'w', encoding='utf-8').write(body)
open(os.path.join(root, 'files.ver'), 'w', encoding='utf-8').write(ver)
print(len(files), 'files', len(body.encode()) // 1024, 'KB')
