// 妻沼聖天山（歓喜院）（2026-12-05、埼玉）：妻沼聖天山（歓喜院）の聖天堂。極彩色の彫刻。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：香炉からお線香のけむりが立ちのぼる。楠と杉がゆれ、石だたみに木もれ日がゆらぐ。夕暮れから石灯籠と堂が灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/menuma/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, smoke: [[80, 258]], smokeCol: '118,116,126' });
