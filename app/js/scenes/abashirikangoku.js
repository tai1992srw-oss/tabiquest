// 博物館網走監獄（2026-12-13、北海道）：赤れんがの塀と丸い塔の、博物館網走監獄の正門。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：木のゆれ（秋は色づいて葉が舞う）・道の木もれ日・塀を雲の影が流れる・鳩・雲。夕暮れから門の灯りがともってゆらぐ。冬は雪景色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/abashirikangoku/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
