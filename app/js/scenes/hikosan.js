// 英彦山神宮（奉幣殿）（2026-12-02、福岡）：修験の山・英彦山神宮の奉幣殿と杉の大木。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：杉ともみじが風にゆれ、玉砂利に木もれ日がゆらぐ。しめ縄の紙垂のゆれ・石灯籠の灯り・とんび。秋は紅葉して落ち葉
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hikosan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
