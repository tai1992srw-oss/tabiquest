// 三原山（伊豆大島）（2026-12-02、東京）：伊豆大島の三原山の火口と溶岩の原、遠くの海。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：火口から湯気（噴気）が立ちのぼる。溶岩の原を雲の影が流れ、遠くの海がきらめく。とんび・雲。晴れた夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/mihara/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], clouds: true, stars: true, fume: [[42, 250]] });
