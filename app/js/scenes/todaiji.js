// 東大寺（2026-12-11、奈良）：鏡池ごしに見る、東大寺の大仏殿と中門。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：しかが池のほとりを真横に歩いていく。池の水面がゆらいで大仏殿の映りこみがゆれる。松と木のゆれ・鳩・雲。夕暮れから大仏殿がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/todaiji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['shika_walk'], from: [-34, 342], to: [262, 342], s: [1, 1], dur: 1200, gap: 3600, t0: 0, day: true, fr: 6 }, { sprites: ['shika_walk'], from: [262, 342], to: [-34, 342], s: [1, 1], dur: 1200, gap: 3600, t0: 1800, day: true, fr: 6 }] });
