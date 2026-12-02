// 九州国立博物館（2026-12-02、福岡）：九州国立博物館の、波の形の屋根のガラスの建物。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ガラスのかべに映る空を雲の影が流れ、夜は灯りがまたたく。木のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kyuhaku/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
