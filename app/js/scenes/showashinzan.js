// 昭和新山（2026-12-13、北海道）：赤茶色の岩はだがむき出しの、昭和新山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：岩はだのあちこちから白い噴気が立ちのぼる。草地を雲の影が流れる。ふもとの森のゆれ（秋は色づいて葉が舞う）・とび・雲。冬は雪景色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/showashinzan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, smoke: [[90, 124], [98, 122], [187, 114]], smokeCol: '205,210,222' });
