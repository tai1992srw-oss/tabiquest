// 城崎温泉（2026-12-11、兵庫）：城崎温泉の、柳がならぶ大谿川と石の太鼓橋、木造の宿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：柳が風にゆれる（秋は黄ばみ、冬は葉を落とす）。川の水面がゆらいで映りこみがゆれる。夕暮れから宿と川ぞいの灯りが灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kinosaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
