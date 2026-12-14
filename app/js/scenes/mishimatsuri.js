// 三島の長いつり橋（2026-12-15、静岡）：谷をまたぐ空色の長いつり橋と、富士山と駿河湾。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：深い谷の森を、雲の影がゆっくり流れる。秋は谷の木が色づいて葉が舞う。とび・木のゆれ・雲。富士山は冬と春だけ雪をかぶる。夜はふもとの街の灯りがともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/mishimatsuri/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
