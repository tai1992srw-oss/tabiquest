// 茶臼山高原（2026-12-15、愛知）：愛知でいちばん高い茶臼山高原と、かさなる山なみ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：丘と山なみを雲の影が流れる。5月の終わりは芝桜がピンクと白の帯になって咲く。花と草のゆれ・とび・雲。冬は雪景色。晴れた夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/chausuyama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, hazeY: 95 });
