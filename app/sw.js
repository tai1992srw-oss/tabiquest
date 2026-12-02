// オフライン対応：アプリ本体と絵を端末に保存して、電波がなくても開けるようにする
// 版を上げるときは VERSION を変える（古い保存は消える）
const VERSION = 'tabiquest-v0.10.403';
// 入れるときに保存するのは、アプリの本体（html・css・js・json）だけ（2026-12-02 アンドロイド版：名所の絵まで約2000こを毎回とり直して、install が105秒かかり、新しい版にならなかった）。
// 絵は使ったときに 'tabiquest-img'（版の名前なし）に保存して、版を上げても消さない。変わった絵は、出したあとに裏で新しくする
const IMG = 'tabiquest-img', FONTS = 'tabiquest-fonts';
const CORE = [
  './', 'index.html', 'manifest.json', 'css/app.css', 'vendor/three.r128.min.js', 'js/main.js', 'js/jissha.js', 'js/depth.js', 'js/card.js', 'js/places.js', 'js/photo_places.js', 'js/plain_places.js', 'js/rewards.js', 'js/store.js', 'js/geo.js', 'js/conditions.js', 'js/ui.js', 'js/arrival.js', 'js/zukan.js', 'js/debug.js', 'js/mihon.js', 'js/map.js', 'js/goals.js', 'js/calendar.js', 'js/shots.js', 'js/home.js', 'js/serifu.js', 'serifu/futsuu.json', 'js/dress.js', 'js/chara2.js', 'assets/chara15/parts15.json', 'assets/map/dot/levels.json', 'js/scenes/photo.js', 'js/scenes/look.js', 'js/scenes/dotscene.js', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png', 'ui/chara_wave.png', 'ui/chara_shoot.png', 'ui/chara_heart.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tabiquest-') && ![VERSION, IMG, FONTS].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
  if (u.origin !== location.origin) return;
  // ためしのページ（lab/）は保存しない：いつもネットから（書き出し直した絵が、古いまま出ないように）
  if (u.pathname.includes('/lab/')) return;
  // 実写の奥行きの AI（合わせて100MBをこえる）は、ここでは保存しない：js/depth.js が自分で保存する（版を上げるたびに読みなおさないように）
  if (u.pathname.includes('/vendor/ort/') || u.pathname.includes('/assets/depth/')) return;
  // アプリ本体と絵：保存したものをすぐ返し、裏でネットから新しくする
  const isImg = /\.(png|jpe?g|webp|gif)$/i.test(u.pathname);
  e.respondWith(caches.open(isImg ? IMG : VERSION).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => null);
    if (hit) { if (!isImg) e.waitUntil(net); return hit; }   // 絵の裏での新しくし直しは待たない（2026-12-02 アンドロイド版：数百まいぶん待って、新しい版への切りかわりが2分おくれた）
    const r = await net; if (r) return r;
    if (e.request.mode === 'navigate') return (await c.match('index.html')) || Response.error();
    return Response.error();
  }));
});
