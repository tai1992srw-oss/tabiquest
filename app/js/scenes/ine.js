// 伊根の舟屋（2026-12-10、京都）：伊根湾ぞいにならぶ舟屋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遊覧船が湾を真横に進み、カモメが空をまう。湾のきらめきと水面のゆらぎ・山の木のゆれ・雲。夜は舟屋の窓が灯って海に映る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ine/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['yuransen'], from: [-50, 262], to: [280, 262], s: [1, 1], dur: 1500, gap: 900, t0: 0, day: true, clip: 'water' }, { sprites: ['yuransen'], from: [280, 262], to: [-50, 262], s: [1, 1], dur: 1500, gap: 900, t0: 1200, day: true, clip: 'water' }] });
