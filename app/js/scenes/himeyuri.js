// ひめゆりの塔（2026-12-13、沖縄）：木立の中の、白いゆりの彫りもののある石の塔。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：木立がしずかにゆれ、参道に木もれ日がゆらぐ。雲がゆっくり流れる。夜は小さな灯りだけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/himeyuri/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, swayAll: true, clouds: true });
