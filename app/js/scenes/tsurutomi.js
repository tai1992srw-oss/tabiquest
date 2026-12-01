// 鶴富屋敷（2026-12-01）：椎葉村の山あいに建つ、大きな屋根の古い屋敷。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：朝と昼は山の霧が横にゆっくり流れる。杉ともみじのゆれ・木もれ日。秋は落ち葉。夜は障子に灯り。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tsurutomi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, leaves: true, sway: true, clouds: true, haze: { times: ['morning', 'day'], per: 360, lo: .6, hi: 1, drift: 6, dper: 520 } });
