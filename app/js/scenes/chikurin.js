// 竹林の小径（嵯峨野）（2026-12-10、京都）：嵯峨野の、背の高い竹にかこまれた小径。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：竹林が風にゆれ、小径に木もれ日がゆらぐ。夕暮れから足もとの灯りが灯る。とび・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/chikurin/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
