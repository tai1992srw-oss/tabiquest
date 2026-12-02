// オフライン対応：アプリ本体と絵を端末に保存して、電波がなくても開けるようにする
// 2026-12-02 くりた「毎回の読みこみが多すぎる。最新版にしたとき、変わった所だけ読みこむようにしたい」：
//   ・公開のときに、GitHub の上でファイルの一覧（files.json ＝ パスと中身のハッシュ）と、その一覧のハッシュ（files.ver）を作る（.github/scripts/make_files.py・pages.yml）
//   ・SW は、起動のたびに小さい files.ver だけを見る。変わっていたら files.json を読み、前の一覧とくらべて、ハッシュが変わった物と消えた物だけを保存から消す
//   ・ふだんは、保存にある物はネットに確かめずにそのまま返す（裏での新しくし直しはしない）。保存にない物は、そのときネットから読んで保存する
//   ・ネットから読むときは「?h=<ハッシュ>」をつけて、GitHub Pages の CDN の古い写しをさける
//   ・本体（html・css・js）が変わったら、画面に知らせて読みなおす（main.js）
// VERSION は画面に出す版。いまは保存の名前には使わない
const VERSION = 'tabiquest-v0.10.450';
const APP = 'tabiquest-app', FONTS = 'tabiquest-fonts', LIST = '__files.json';
const CORE = [
  './', 'index.html', 'manifest.json', 'css/app.css', 'vendor/three.r128.min.js', 'js/main.js', 'js/jissha.js', 'js/depth.js', 'js/tone.js', 'js/card.js', 'js/places.js', 'js/photo_places.js', 'js/plain_places.js', 'js/rewards.js', 'js/store.js', 'js/geo.js', 'js/conditions.js', 'js/ui.js', 'js/arrival.js', 'js/zukan.js', 'js/debug.js', 'js/mihon.js', 'js/map.js', 'js/goals.js', 'js/calendar.js', 'js/shots.js', 'js/home.js', 'js/serifu.js', 'serifu/futsuu.json', 'js/dress.js', 'js/chara2.js', 'assets/chara15/parts15.json', 'assets/map/dot/levels.json', 'js/scenes/photo.js', 'js/scenes/look.js', 'js/scenes/dotscene.js', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png', 'ui/chara_wave.png', 'ui/chara_shoot.png', 'ui/chara_heart.png'
];
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);   // 手もとの開発サーバーでは保存しない（いつもネットから）
const scopeUrl = p => new URL(p, self.registration.scope).href;
let list = null;   // いまの一覧 { files: { パス: ハッシュ } }
const getList = async () => list || (list = await caches.open(APP).then(c => c.match(LIST)).then(r => r ? r.json() : null).catch(() => null));
const relOf = url => { const s = self.registration.scope; return url.startsWith(s) ? decodeURIComponent(url.slice(s.length).split(/[?#]/)[0]) || 'index.html' : null; };

// 一覧をくらべて、変わった物だけ保存から消す。返り値：{ n：消した数, core：本体が変わったか }
let syncing = null;
async function sync() {
  if (LOCAL) return { n: 0, core: false };
  const c = await caches.open(APP), old = await getList();
  const ver = await fetch('files.ver?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.text() : null).catch(() => null);
  if (!ver || (old && old.ver === ver.trim())) return { n: 0, core: false };
  const nw = await fetch('files.json?v=' + ver.trim(), { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null);
  if (!nw?.files) return { n: 0, core: false };
  nw.ver = ver.trim();
  let n = 0, core = false;
  const keys = await c.keys();
  for (const req of keys) { if (req.url.endsWith(LIST)) continue; const p = relOf(req.url); if (p === null) continue;
    const was = old?.files?.[p], now = nw.files[p];
    if (!old || was !== now) { await c.delete(req); n++; if (/\.(html|css|js)$/.test(p) || p === 'index.html') core = true; } }   // 前の一覧がない（はじめて・前のしくみから）ときは、ぜんぶ読みなおす
  await c.put(LIST, new Response(JSON.stringify(nw), { headers: { 'content-type': 'application/json' } })); list = nw;
  return { n, core: core && !!old };
}
const runSync = () => syncing || (syncing = sync().finally(() => { syncing = null; }));

self.addEventListener('install', e => {
  e.waitUntil((async () => { if (!LOCAL) { const c = await caches.open(APP); for (const u of CORE) if (!(await c.match(u, { ignoreSearch: true }))) await c.add(new Request(u, { cache: 'reload' })).catch(() => {}); } await self.skipWaiting(); })());
});
self.addEventListener('activate', e => {
  // 前のしくみの保存（tabiquest-v…・tabiquest-img）は消す。一度だけ、使う物を読みなおす
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tabiquest-') && ![APP, FONTS].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()).then(() => runSync()));
});
// 画面から「確かめて」（起動のたび。main.js）→ 一覧をくらべて、結果を返す
self.addEventListener('message', e => {
  if (e.data?.type !== 'sync') return;
  e.waitUntil(runSync().then(r => e.source?.postMessage({ type: 'synced', ...r })).catch(() => {}));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // 天気はいつもネットから（保存しない）
  if (u.hostname.endsWith('open-meteo.com')) return;
  // 文字（Google Fonts）：一度読んだものを保存して使う
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(e.request); if (hit) return hit;
      try { const r = await fetch(e.request); if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; } catch (err) { return hit || Response.error(); }
    }));
    return;
  }
  if (u.origin !== location.origin || LOCAL) return;
  // ためしのページ（lab/）は保存しない：いつもネットから（書き出し直した絵が、古いまま出ないように）
  if (u.pathname.includes('/lab/')) return;
  // 実写の奥行きの AI（合わせて100MBをこえる）は、ここでは保存しない：js/depth.js が自分で保存する（版を上げるたびに読みなおさないように）
  if (u.pathname.includes('/vendor/ort/') || u.pathname.includes('/assets/depth/')) return;
  // 4px の名前だけの絵（assets/chara15/d2only/…）はファイルがない：ネットに行かずに「ない」と返す（起動のたびに数十回 404 を取りに行っていた）
  if (u.pathname.includes('/assets/chara15/d2only/')) { e.respondWith(new Response('', { status: 404 })); return; }
  // 一覧そのものは保存しない
  if (/\/files\.(json|ver)$/.test(u.pathname)) return;
  // アプリ本体と絵：保存にあれば、そのまま返す。なければネットから読んで保存する
  e.respondWith(caches.open(APP).then(async c => {
    const nav = e.request.mode === 'navigate', key = nav ? scopeUrl('index.html') : e.request;
    const hit = await c.match(key, { ignoreSearch: true }); if (hit) return hit;
    const p = nav ? 'index.html' : relOf(u.href), h = p && (await getList())?.files?.[p];
    try {
      const r = await fetch(h ? scopeUrl(p) + '?h=' + h : e.request, { cache: h ? 'default' : 'no-cache' });
      if (r.ok) await c.put(nav ? scopeUrl('index.html') : p ? scopeUrl(p) : e.request, r.clone());
      return r;
    } catch (err) {
      return (nav && await c.match(scopeUrl('index.html'))) || Response.error();
    }
  }));
});
