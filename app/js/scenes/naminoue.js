// 波上宮（2026-12-13、沖縄）：がけの上にたつ波上宮と、なぎさの白い砂浜。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：砂浜に小さな波が寄せてはかえす。海がゆらいできらめく。がけの木のゆれ・海鳥・雲。夕暮れからお宮の灯籠がしずかに灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/naminoue/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true });
