// 飫肥城（2026-12-01）：飫肥城の大手門。苔むした石垣と、飫肥杉・楠の大木。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：飫肥杉と楠の大木が風にゆれ、石畳の木もれ日がゆらぐ。夕暮れに門の灯りがともる。秋は落ち葉
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/obi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, leaves: true, sway: true, swayAll: true, clouds: true });
