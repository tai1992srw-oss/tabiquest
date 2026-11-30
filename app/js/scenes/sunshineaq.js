// サンシャイン水族館（2026-11-27）：サンシャイン水族館の屋上の「天空のペンギン」（空を飛ぶように泳ぐ水そう）。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は水そうが青く光る絵。店先の花（ハイビスカス・あじさい）は夏だけ咲く。ヤシは秋も緑
// 動き（2026-12-01）：天空のペンギンが水そうの中を泳ぐ（大きな動き。水そうの中だけに出る）、水面のきらめき、雲がゆっくり流れる、ヤシ・木の葉のゆれ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sunshineaq/', ground: { base: 1.02, top: 0.8, hz: 0.55, s: 2, x: 0.22 }, leaves: true, clouds: true, sway: true, movers: [{ sprites: ['penguin'], from: [-20, 150], to: [250, 116], s: [.75, .95], dur: 150, gap: 230, clip: true }, { sprites: ['penguin'], from: [250, 170], to: [20, 158], s: [.6, .5], dur: 170, gap: 270, t0: 100, clip: true }, { sprites: ['penguin'], from: [-20, 175], to: [250, 146], s: [.5, .62], dur: 190, gap: 320, t0: 210, clip: true }] });
