// 明石市立天文科学館（2026-12-11、兵庫）：東経135度の子午線の上に立つ、明石市立天文科学館の時計塔。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：電車が高架を真横に走る。木のゆれ・鳩・雲。夕暮れから時計塔が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tenmonkan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['sanyo'], from: [-130, 257], to: [358, 257], s: [1, 1], dur: 420, gap: 1000, t0: 0 }, { sprites: ['sanyo'], from: [358, 257], to: [-130, 257], s: [1, 1], dur: 420, gap: 1000, t0: 500 }] });
