// カップヌードルミュージアム 横浜（2026-12-09、神奈川）：みなとみらいの、赤茶色の四角いカップめんの博物館と、うしろの観覧車。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は観覧車の灯りの色が順にめぐる。並木のゆれ・広場の木もれ日・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/cupnoodle/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
