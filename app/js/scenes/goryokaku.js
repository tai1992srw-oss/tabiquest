// 五稜郭（五稜郭タワー）（2026-12-13、北海道）：タワーの上から見下ろす、星の形の五稜郭。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春（5月）は桜が咲いて、星の形がピンクにふちどられる。堀の水面がゆらいできらめき、街を雲の影が流れる。夜は街の灯りがまたたき、冬の夜は堀のまわりの電球が星の形に光る。雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/goryokaku/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
