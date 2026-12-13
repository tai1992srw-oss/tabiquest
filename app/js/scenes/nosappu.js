// 納沙布岬（2026-12-13、北海道）：本土でいちばん東の、納沙布岬の白い灯台。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：漁船が沖を真横に進む。岩に波が寄せ、海がゆらぐ。草地を雲の影が流れる・カモメ・雲。冬は海に流氷がうかぶ。夜は灯台が灯り、星がまたたく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nosappu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, movers: [{ sprites: ['gyosen'], from: [-50, 204], to: [280, 204], s: [1, 1], dur: 2000, gap: 5600, t0: 200, day: true, clip: 'water', seasons: ['spring', 'summer', 'autumn'] }, { sprites: ['gyosen'], from: [280, 204], to: [-50, 204], s: [1, 1], dur: 2000, gap: 5600, t0: 3000, day: true, clip: 'water', seasons: ['spring', 'summer', 'autumn'] }] });
