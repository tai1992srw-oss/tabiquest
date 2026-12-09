// 富田林寺内町（2026-12-10、大阪）：富田林寺内町の、白かべと格子の古い町家がならぶ通り。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：町家ののれんが風にゆれる。夕暮れから軒の灯りがともる。木のゆれ・石だたみの木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tondabayashi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
