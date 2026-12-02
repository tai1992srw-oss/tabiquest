// 旦過市場（2026-12-02、福岡）：「北九州の台所」旦過市場の、屋根のある古い市場の通り。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：つり下げの布とちょうちんが風にゆれ、屋根からもれる光と影がゆらぐ。夕暮れは裸電球とちょうちんが灯る。屋根のすき間の雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tanga/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, clouds: true });
