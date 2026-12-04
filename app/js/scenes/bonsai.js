// 大宮盆栽村（2026-12-04、埼玉）：大宮盆栽村の盆栽園。棚にならぶ盆栽と、奥の日本家屋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：大きな松と木がゆれ、砂利に木もれ日がゆらぐ。秋はもみじの葉が舞う。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/bonsai/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
