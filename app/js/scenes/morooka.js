// 師岡熊野神社（2026-12-09、神奈川）：師岡熊野神社の石の鳥居と社殿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：しめ縄の紙垂が風にゆれ、からすが空を横切る。池の水面のゆらぎ・社の森のゆれ・参道の木もれ日・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/morooka/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
