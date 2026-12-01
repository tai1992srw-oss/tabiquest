// えびの高原（2026-12-01）：霧島の山なみのえびの高原。ススキの草原と池、硫黄山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：硫黄山の噴気（白い湯気）が立ちのぼる。ススキのゆれ・池のきらめき・雲。ススキの穂は秋だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ebino/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, swayAll: true, clouds: true, fume: [[200, 172], [218, 160]] });
