// 久能山東照宮（2026-12-15、静岡）：黒うるしと朱色に、金と色とりどりの彫り物がかがやく久能山東照宮の社殿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：金のかざりがちらちらときらめく。うしろの山の森を雲の影が流れる。木のゆれ・石だたみの木もれ日・鳩・雲。秋は手前のもみじが赤く色づいて葉が舞う。夕暮れから灯籠がともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kunozan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
