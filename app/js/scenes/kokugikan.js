// 両国国技館（2026-12-02、東京）：両国国技館の緑の大屋根と、色とりどりののぼり。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ならんだのぼりが風にゆれる。木のゆれ・鳩・雲。夕暮れから入口が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kokugikan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
