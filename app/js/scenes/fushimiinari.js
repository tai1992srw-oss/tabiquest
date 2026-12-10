// 伏見稲荷大社（2026-12-10、京都）：伏見稲荷大社の、朱色の鳥居がつづく千本鳥居。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：鳥居のすき間の木もれ日がゆらぎ、山の森がゆれる。夕暮れから灯ろうが灯る。からす・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/fushimiinari/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
