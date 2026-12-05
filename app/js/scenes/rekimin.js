// 国立歴史民俗博物館（佐倉城址）（2026-12-05、千葉）：佐倉城あとの空堀の土手と、歴史の博物館。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：空堀の土手を雲の影が流れ、城あとの木がゆれる。芝生の木もれ日・鳩・雲。春は城あとの桜が咲き、秋は色づいて葉が舞う
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/rekimin/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
