// 長谷寺（2026-12-11、奈良）：長谷寺の、屋根つきの長い石段（登廊）とつり灯籠。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春（4月下旬〜5月上旬）は登廊のわきのぼたんが咲く。つり灯籠がゆれて夕暮れから灯る。秋は山が色づく。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hasenara/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
