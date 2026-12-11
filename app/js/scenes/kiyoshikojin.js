// 清荒神清澄寺（2026-12-11、兵庫）：清荒神清澄寺の本堂と、大きな香炉。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：香炉からお線香のけむりが立ちのぼる。木のゆれ・境内の木もれ日・鳩・雲。夕暮れから灯りが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kiyoshikojin/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: -0.24 }, gulls: [52, 84], sway: true, clouds: true, smoke: [[150, 248], [153, 247], [147, 247], [151, 245], [149, 249]], smokeCol: '242,242,246' });
