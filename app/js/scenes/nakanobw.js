// 中野ブロードウェイ（2026-12-02、東京）：アーケードのむこうの中野ブロードウェイの入口。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：看板がまたたき、ガラスの屋根を雲の影が流れる。夕方から灯り
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nakanobw/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 } });
