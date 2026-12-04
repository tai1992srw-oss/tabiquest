// オフライン対応：アプリ本体と絵を端末に保存して、電波がなくても開けるようにする
// 2026-12-02 くりた「毎回の読みこみが多すぎる。最新版にしたとき、変わった所だけ読みこむようにしたい」：
//   ・公開のときに、GitHub の上でファイルの一覧（files.json ＝ パスと中身のハッシュ）と、その一覧のハッシュ（files.ver）を作る（.github/scripts/make_files.py・pages.yml）
//   ・ふだんは、保存にある物はネットに確かめずにそのまま返す。保存にない物は、そのときネットから読んで保存する
//   ・ネットから読むときは「?h=<ハッシュ>」をつけて、GitHub Pages の CDN の古い写しをさける。読んだ中身のハッシュが一覧と合わない物は、保存しない
// 2026-12-04 くりた「外で使ったら、めちゃくちゃ起動に時間がかかった。起動してから毎回ダウンロードしているようなら、やめてほしい」：
//   前は、新しい版が出ていると、起動のとちゅうで変わった物を保存から消して、画面を読みなおしていた（＝新しい版が出るたびに、起動がネットを待つ）。いまは、
//   ・起動は、いまスマホにある版（「いまの版」の一覧）の物だけでする。ネットを待たない。とちゅうで画面を読みなおさない
//   ・新しい版は、起動のあとに裏で読んで「次の版」としてためておく（stage）。そのあいだ、いまの版の物は消さない
//   ・「次の版」がぜんぶそろったら、次にアプリを開いたとき（画面を読みこむ瞬間）に切りかえる（promote）。そろっていなければ、いまの版のまま
// 保存の置き場所：
//   tabiquest-shell … 本体（html・css・jsb・小さな設定）と、次の版のために先に読んだ絵。「パス?h=ハッシュ」の名前で置くので、同じパスの「いまの版」と「次の版」をいっしょに持てる
//                     __active.json ＝ いまの版の一覧、__next.json ＝ 次の版の一覧（ready：そろった、del：切りかえのときに絵の保存から消す物）
//   tabiquest-app   … 絵など。パスの名前で置く（前からのまま）。__files.json ＝ この保存が合っている一覧
// VERSION は画面に出す版。保存の名前には使わない
const VERSION = 'tabiquest-v0.10.501';
const APP = 'tabiquest-app', FONTS = 'tabiquest-fonts', SHELL = 'tabiquest-shell';
const LIST = '__files.json', ACTIVE = '__active.json', NEXT = '__next.json';
// 本体：はじめに要る物と、コードと組みで動く物。次の版では、ぜんぶそろえてから切りかえる。
//   一覧（files.json）から、ここに当てはまる物を自動でひろう（前にあった「先に読む物の一覧 CORE」は、なくなった。js を足しても、ここは直さなくてよい）
const SHELL_RE = /^(index\.html$|manifest\.json$|(css|jsb|ui|icons|serifu)\/|vendor\/three)/;
const SHELL_MORE = ['assets/chara15/parts15.json', 'assets/map/dot/levels.json'];
const isShell = p => SHELL_RE.test(p) || SHELL_MORE.includes(p);
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);   // 手もとの開発サーバーでは保存しない（いつもネットから）
const scopeUrl = p => new URL(p, self.registration.scope).href;
const relOf = url => { const s = self.registration.scope; return url.startsWith(s) ? decodeURIComponent(url.slice(s.length).split(/[?#]/)[0]) || 'index.html' : null; };
const key = (p, h) => scopeUrl(p) + '?h=' + h;   // 本体の置き場の名前。ネットから読むときの住所も同じ
const openC = n => caches.open(n);

// 一覧 { ver, files: { パス: ハッシュ } } の読み書き（一度読んだら覚えておく）
const memo = {};
const getList = (cache, name) => memo[name] || (memo[name] = openC(cache).then(c => c.match(scopeUrl(name))).then(r => r ? r.json() : null).catch(() => null));
const putList = async (cache, name, v) => {
  const c = await openC(cache);
  if (v) await c.put(scopeUrl(name), new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } })); else await c.delete(scopeUrl(name));
  memo[name] = Promise.resolve(v || null);
};
const active = () => getList(SHELL, ACTIVE), next = () => getList(SHELL, NEXT), artList = () => getList(APP, LIST);

// ネットから読んで、中身のハッシュが一覧と合う物だけ返す（CDN の古い写しや、公開のとちゅうの食いちがいを保存しないため）
const sha10 = async buf => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1', buf)), b => b.toString(16).padStart(2, '0')).join('').slice(0, 10);
// 保存する物には、サーバーの「10分は使いまわしてよい」という印（cache-control）をつけない：ブラウザが前の版のコードを覚えたまま、読みなおしたあとも使ってしまうことがあった
const fresh = (r, buf) => new Response(buf, { headers: { 'content-type': r.headers.get('content-type') || 'application/octet-stream', 'cache-control': 'no-cache' } });
async function pull(p, h) {
  try {
    const r = await fetch(key(p, h), { cache: 'no-store' }); if (!r.ok) return null;
    const buf = await r.arrayBuffer(); return (await sha10(buf)) === h ? fresh(r, buf) : null;
  } catch (e) { return null; }
}
// まとめて読んで、本体の置き場に入れる（いちどに3つ。使っている人の読みこみのじゃまをしないように）。1つでも読めなければ false。続けて何度も読めないとき（電波がない）は、そこでやめる
async function pullAll(paths, F, store) {
  let i = 0, bad = 0, run = 0;
  const work = async () => { while (i < paths.length && run < 8) { const p = paths[i++], r = await pull(p, F[p]); if (r && await store.put(key(p, F[p]), r).then(() => true, () => false)) run = 0; else { bad++; run++; } } };
  await Promise.all([work(), work(), work()]);
  return !bad && i >= paths.length;
}
// キャラの絵のまとめファイル（packs/）は、名前に中身の印が入る。目次（packs/index.json）の前と次をくらべて、保存にあるまとめの「次の名前」をひろう
async function packNeeds(app, store, F) {
  try {
    const IX = 'packs/index.json'; if (!F[IX]) return [];
    const a = await app.match(scopeUrl(IX), { ignoreVary: true }), b = await store.match(key(IX, F[IX])); if (!a || !b) return [];   // b がない＝目次は変わっていない
    const o = await a.json(), n = await b.json(), out = [], held = async name => !!name && !!(await app.match(scopeUrl('packs/' + name), { ignoreVary: true }));
    for (const d in n.dirs || {}) { const x = o.dirs?.[d], y = n.dirs[d]; if (x && x !== y && F['packs/' + y] && await held(x)) out.push('packs/' + y); }
    if (n.json && n.json !== o.json && F['packs/' + n.json] && await held(o.json)) out.push('packs/' + n.json);
    return out;
  } catch (e) { return []; }
}

// ---- 次の版を、裏でそろえる ----
// 返り値 state：latest（いまが最新）／ready（次の版がそろった）／partial（とちゅう。次のときに続きから）／offline（ネットにつながらない）／local（手もと）
let staging = null;
const runStage = () => staging || (staging = stage().catch(() => ({ state: 'partial' })).finally(() => { staging = null; }));
async function stage() {
  if (LOCAL) return { state: 'local' };
  const ver = await fetch('files.ver?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.text() : '').then(t => t.trim()).catch(() => '');
  if (!/^[0-9a-f]{8,40}$/.test(ver)) return { state: 'offline' };
  const A = await active(), store = await openC(SHELL); let N = await next();
  // そうじ：いまの版・次の版・これからそろえる版（F）の、どれにも要らない物を、本体の置き場から消す。残した物の名前を返す
  const sweep = async F => { const have = new Set();
    for (const req of await store.keys()) { const h = new URL(req.url).searchParams.get('h'); if (!h) continue; const p = relOf(req.url);
      if (p !== null && ((A && isShell(p) && A.files[p] === h) || (N && N.files[p] === h) || (F && F[p] === h))) have.add(req.url); else await store.delete(req); }
    return have; };
  if (A && A.ver === ver) { if (N) { await putList(SHELL, NEXT, null); N = null; } await sweep(); return { state: 'latest', ver }; }
  if (N && N.ver === ver && N.ready) return { state: 'ready', ver };
  if (N && N.ver !== ver && !N.ready) { await putList(SHELL, NEXT, null); N = null; }   // そろう前に、もっと新しい版が出た：読みかけの一覧は捨てる（読んだ物は、中身が同じなら下でそのまま使う）
  let T = N && N.ver === ver ? N : null;   // T：これからそろえる版
  if (!T) {
    const nw = await fetch('files.json?v=' + ver + '&t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null);
    if (!nw?.files || (nw.ver && nw.ver !== ver)) return { state: 'offline' };   // 一覧と files.ver が食いちがう（公開のとちゅう）：次のときに
    T = { ver, files: nw.files, ready: false };
    if (!N) { await putList(SHELL, NEXT, T); N = T; }   // そろった「次の版」がすでにあるときは、それを残したまま、新しいほうをそろえる（そろったら入れかえる）
  }
  const app = await openC(APP), F = T.files;
  let R = await artList();
  if (!R) { for (const k of await app.keys()) await app.delete(k); R = { ver, files: F }; await putList(APP, LIST, R); }   // はじめて：絵の保存は空のはず。これから読む絵は、この一覧に合っている
  const have = await sweep(F), need = [], del = [];
  for (const p in F) if (isShell(p) && !have.has(key(p, F[p]))) need.push(p);   // 本体は、ぜんぶ
  for (const req of await app.keys()) {   // 絵は、保存にある物のうち、変わった物だけ
    const p = relOf(req.url); if (p === null || p === LIST) continue;
    if (isShell(p) || !(p in F)) del.push(req.url);   // 前のしくみで絵の保存に入っていた本体・サイトからなくなった物：切りかえのときに消す
    else if (R.files[p] !== F[p] && !have.has(key(p, F[p]))) need.push(p);
  }
  if (!(await pullAll(need, F, store))) return { state: 'partial', ver };
  if (!(await pullAll((await packNeeds(app, store, F)).filter(p => !have.has(key(p, F[p]))), F, store))) return { state: 'partial', ver };
  T.del = del; T.ready = true; await putList(SHELL, NEXT, T); N = T;
  // まだ「いまの版」がなく、前のしくみの本体も保存にない（＝はじめて開いた。画面はネットから読んだ最新）：すぐに切りかえてよい
  if (!A && !(await app.match(scopeUrl('index.html'), { ignoreVary: true }))) await promote(true);
  return { state: 'ready', ver };
}

// ---- そろった「次の版」に切りかえる ----
// 画面を読みこむ瞬間（fetch の navigate）と、画面から頼まれたとき（apply・前の版の画面の sync）に呼ぶ。そろえているとちゅうは切りかえない
async function promote(force) {
  if (staging && !force) return false;
  const N = await next(); if (!N?.ready) return false;
  const app = await openC(APP), store = await openC(SHELL), F = N.files;
  for (const req of await store.keys()) {   // 先に読んでおいた絵を、絵の保存へ
    const h = new URL(req.url).searchParams.get('h'), p = relOf(req.url); if (!h || p === null || isShell(p) || F[p] !== h) continue;
    const r = await store.match(req); if (r) await app.put(scopeUrl(p), r);
  }
  for (const u of N.del || []) await app.delete(u, { ignoreVary: true });
  const L = { ver: N.ver, files: F };
  await putList(APP, LIST, L); await putList(SHELL, ACTIVE, L); await putList(SHELL, NEXT, null);   // ここで切りかわる。とちゅうで止まっても、次のときに上からやり直せる
  return true;   // 本体の置き場の古い物は、次の stage のそうじで消す
}
// ほかに開いている画面（別のタブ）は、前の版のコードで動いている：知らせて、次に前に出たときに読みなおしてもらう（main.js）
const tellOthers = async except => { for (const c of await self.clients.matchAll({ type: 'window' })) if (c.id !== except) c.postMessage({ type: 'promoted' }); };

self.addEventListener('install', e => { e.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', e => {
  // 前のしくみの保存（tabiquest-v…・tabiquest-img）は消す。ここでは、ネットを待つことをしない（終わるまで、画面の読みこみがぜんぶ待たされるため）
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tabiquest-') && ![APP, FONTS, SHELL].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => {
  const t = e.data?.type, reply = m => { try { (e.ports?.[0] || e.source)?.postMessage(m); } catch (err) {} };
  // check：起動のあと・アプリに戻ったときに、画面から「新しい版があれば、裏でそろえておいて」（main.js）
  if (t === 'check') e.waitUntil(runStage().then(async r => {
    if (r.state === 'ready' && !(await active())) await promote();   // この画面は新しいしくみ（ネットから読んだ最新）なので、はじめての版は、すぐ切りかえてよい
    reply({ type: 'staged', ...r });
  }));
  // apply：デバッグ版の「最新を読む」。そろえて、すぐ切りかえる。画面は ok なら自分で読みなおす
  else if (t === 'apply') e.waitUntil(runStage().then(async r => {
    const ok = await promote(); if (ok) await tellOthers(e.source?.id);   // ネットにつながらなくても、すでにそろっている「次の版」があれば切りかえる
    reply({ type: 'applied', ok, state: r.state });
  }));
  // sync：前のしくみの画面から。新しい版がそろったら切りかえて「読みなおして」と返す（前の画面は、これで読みなおして、新しいしくみになる）。
  //   返すのは、ここで切りかえたときの1回だけ（切りかえたあとも前の画面が頼んでくることがある。そのたびに返すと、読みなおしがくり返される）
  else if (t === 'sync') e.waitUntil(runStage().then(async r => {
    if (r.state === 'ready' && await promote()) reply({ type: 'synced', n: 1, core: true });
  }));
  else if (t === 'state') e.waitUntil(Promise.all([active(), next(), artList()]).then(([A, N, R]) => reply({ type: 'state', sw: VERSION, active: A?.ver || null, next: N?.ver || null, ready: !!N?.ready, art: R?.ver || null })));
});

// 保存にない絵をネットから読んだとき：中身が一覧と合えば保存する。合わなければ（サーバーのほうが新しい）保存しないで、一覧を確かめなおす
let kicked = 0;
async function keep(r, p, h, staged) {
  try {
    const buf = await r.arrayBuffer();
    if ((await sha10(buf)) !== h) { if (Date.now() - kicked > 5 * 60e3) { kicked = Date.now(); await runStage(); } return; }
    if (staged) await (await openC(SHELL)).put(key(p, h), fresh(r, buf)); else await (await openC(APP)).put(scopeUrl(p), fresh(r, buf));
  } catch (e) {}
}
async function serve(e, p, nav) {
  // 画面を読みこむ瞬間：そろった「次の版」があれば、ここで切りかえる（ネットは使わない）
  if (nav) { try { if (await promote()) e.waitUntil(tellOthers(e.resultingClientId)); } catch (err) {} }
  if (isShell(p)) {
    // 本体：いまの版の一覧にあるハッシュの物を返す（裏で次の版を読んでいても、まざらない）
    const h = (await active())?.files[p];
    if (h) {
      const store = await openC(SHELL), hit = await store.match(key(p, h)); if (hit) return hit;
      const r = await pull(p, h); if (r) { e.waitUntil(store.put(key(p, h), r.clone()).catch(() => {})); return r; }   // ふつうは通らない（保存が欠けたとき）
    } else {
      // まだ「いまの版」がない（前のしくみの保存で動いている・はじめて）：前の保存にあれば、そこから
      const hit = await (await openC(APP)).match(scopeUrl(p), { ignoreVary: true }); if (hit) return hit;
    }
    return fetch(e.request).catch(() => Response.error());
  }
  // 絵など：保存にあれば、そのまま返す。なければネットから読んで保存する
  const app = await openC(APP), hit = await app.match(scopeUrl(p), { ignoreVary: true }); if (hit) return hit;
  const N = await next(), R = await artList(), h = (N || R)?.files[p];   // いちばん新しい一覧のハッシュで読む（サーバーにあるのは、いちばん新しい版だけ）
  if (!h) return fetch(e.request).catch(() => Response.error());   // 一覧にない物（まだ一覧がない・一覧より新しい）は、保存しない
  const staged = !!(N && R && R.files[p] !== h);   // 次の版で変わった・足された物：絵の保存（いまの版）には入れず、次の版のために取っておく
  if (staged) { const s = await (await openC(SHELL)).match(key(p, h)); if (s) return s; }
  try {
    const r = await fetch(key(p, h), { cache: 'no-store' });
    if (r.ok) e.waitUntil(keep(r.clone(), p, h, staged));
    return r;
  } catch (err) { return Response.error(); }
}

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
  const nav = e.request.mode === 'navigate', p = nav ? 'index.html' : relOf(u.href);
  if (p === null) return;
  e.respondWith(serve(e, p, nav));
});
