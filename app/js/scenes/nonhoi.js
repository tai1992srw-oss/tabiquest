// のんほいパーク（2026-12-15、愛知）：広いアジアゾウの広場と、観覧車と展望塔。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：アジアゾウが、広場を真横にゆっくり歩く。水あび場のゆらぎ・木のゆれ・鳩・雲。夜は観覧車の灯りの色が順にめぐる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nonhoi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['zou'], from: [-50, 247], to: [280, 247], s: [1, 1], dur: 2600, gap: 6200, t0: 700, day: true, fr: 24 }, { sprites: ['zou'], from: [280, 247], to: [-50, 247], s: [1, 1], dur: 2600, gap: 6200, t0: 3800, day: true, fr: 24 }] });
