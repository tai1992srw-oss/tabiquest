// 湯村温泉（2026-12-11、兵庫）：湯村温泉の、98度の湯がわく荒湯と春来川。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：荒湯から湯けむりがもくもく立ちのぼる。川の水面がゆらぐ。山の木のゆれ・とび・雲。夕暮れから川ぞいの灯りが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yumura/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, steam: [[50, 228], [120, 255]] });
