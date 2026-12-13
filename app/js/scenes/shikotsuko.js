// 支笏湖（支笏湖温泉）（2026-12-13、北海道）：支笏湖の赤い鉄の橋（山線鉄橋）と、風不死岳・樽前山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春から秋はスワンボートが湖を真横に進む。すんだ水面がゆらいで橋の映りこみがゆれる。森のゆれ（秋は色づく）・とび・雲。夕暮れから橋の灯りがともる。冬は雪景色（湖はこおらない）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shikotsuko/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['swanboat'], from: [-50, 214], to: [280, 214], s: [1, 1], dur: 1500, gap: 4400, t0: 200, day: true, clip: 'water', seasons: ['spring', 'summer', 'autumn'] }, { sprites: ['swanboat'], from: [280, 214], to: [-50, 214], s: [1, 1], dur: 1500, gap: 4400, t0: 2400, day: true, clip: 'water', seasons: ['spring', 'summer', 'autumn'] }], hazeY: 132 });
