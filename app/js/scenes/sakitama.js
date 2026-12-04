// 埼玉古墳群（さきたま古墳公園）（2026-12-04、埼玉）：さきたま古墳公園の丸墓山古墳と稲荷山古墳、手前の堀。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：堀の水面がきらめき、木がゆれる。遠くの町なみはかすむ。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sakitama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, hazeY: 176 });
