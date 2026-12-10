// 京都鉄道博物館（2026-12-10、京都）：京都鉄道博物館の、扇形車庫にならぶ蒸気機関車。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：蒸気機関車の列車が真横に走ってけむりをはく。車庫の灯りがゆらぐ。木のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tetsudohaku/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['sl'], from: [-130, 301], to: [358, 301], s: [1, 1], dur: 700, gap: 1100, t0: 0 }, { sprites: ['sl'], from: [358, 301], to: [-130, 301], s: [1, 1], dur: 700, gap: 1100, t0: 900 }] });
