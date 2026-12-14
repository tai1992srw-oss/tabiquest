// 河津七滝（2026-12-15、静岡）：石の柱がならぶ岩のあいだから落ちる、河津七滝の釜滝。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：白い滝がいきおいよく落ちつづける。みどり色の滝つぼがゆらいできらめく。秋はもみじが色づいて葉が舞う。木のゆれ・デッキの木もれ日・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nanadaru/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, clouds: true, leaves: true });
