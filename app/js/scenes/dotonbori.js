// 道頓堀（戎橋）（2026-12-10、大阪）：道頓堀川と戎橋、両岸にならぶ大きな看板（文字なし）。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：川の遊覧船が真横に進む。夕暮れから看板が灯り、夜はネオンが点いたり消えたりして川に映ってゆれる。柳のゆれ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/dotonbori/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['tombori'], from: [-50, 268], to: [280, 268], s: [1, 1], dur: 900, gap: 700, t0: 0, day: true, clip: 'water' }, { sprites: ['tombori'], from: [280, 268], to: [-50, 268], s: [1, 1], dur: 900, gap: 700, t0: 800, day: true, clip: 'water' }] });
