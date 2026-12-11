// 灘の酒蔵（灘五郷）（2026-12-11、兵庫）：灘五郷の、焼き杉板と白かべの古い酒蔵と、杉玉。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：のれんと杉玉がゆれる。石だたみの木もれ日・木のゆれ・鳩・雲。夕暮れから入口が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nadagogo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
