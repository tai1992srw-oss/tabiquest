// 保津川下り（亀岡の乗船場）（2026-12-10、京都）：保津川の渓谷と、岩のあいだを流れる川。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：保津川下りの舟が川を真横に進む。川の水面のゆらぎと白い瀬・山のゆれ（秋は紅葉）・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hozugawa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['hozubune'], from: [-50, 262], to: [280, 262], s: [1, 1], dur: 1300, gap: 900, t0: 0, day: true, clip: 'water' }, { sprites: ['hozubune'], from: [280, 262], to: [-50, 262], s: [1, 1], dur: 1300, gap: 900, t0: 1100, day: true, clip: 'water' }] });
