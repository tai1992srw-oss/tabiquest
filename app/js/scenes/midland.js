// 名古屋駅前の屋上の展望台（2026-12-15、愛知）：高いビルの屋上の回廊から見下ろす名古屋の街。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：街を雲の影がゆっくり流れ、ガラスに空が映る。夜は街の灯りが一面にまたたき、飛行機の灯りが通る。雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/midland/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, clouds: true, planes: [14, 50], hazeY: 95 });
