// 嵐山（渡月橋）（2026-12-10、京都）：桂川にかかる渡月橋と、うしろの嵐山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：屋形舟が桂川を真横に進む。川の水面のゆらぎときらめき・山のゆれ（春は桜、秋は紅葉）・とびが空をまう・雲。夜は橋の灯りが川に映る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/togetsukyo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, leaves: true, movers: [{ sprites: ['arashibune'], from: [-50, 276], to: [280, 276], s: [1, 1], dur: 1500, gap: 900, t0: 0, day: true, clip: 'water' }, { sprites: ['arashibune'], from: [280, 276], to: [-50, 276], s: [1, 1], dur: 1500, gap: 900, t0: 1200, day: true, clip: 'water' }] });
