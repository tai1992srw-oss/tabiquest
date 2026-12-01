// 鵜戸神宮（2026-12-01）：海べの洞くつの中に建つ朱塗りの本殿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：洞くつの外の岩に波が打ちつけて、しぶきが上がる。寄せる波・海のきらめき。夕暮れから本殿の灯りがともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/udo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, swayAll: true, clouds: true, movers: [{ sprites: ['splash'], from: [36, 240], to: [36, 240], s: [.6, .6], once: true, dur: 30, gap: 70, t0: 0 }] });
