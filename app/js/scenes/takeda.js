// 竹田城跡（2026-12-11、兵庫）：山の上にのびる、竹田城跡の石垣。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：秋の朝は谷に雲海がわいて、ゆっくり流れる。山を雲の影が流れ、松がゆれる。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/takeda/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, haze: { times: ['morning'], seasons: ['autumn'], per: 300, lo: .7, hi: 1, drift: 6, dper: 520 } });
