// 鋸山（日本寺）（2026-12-05、千葉）：鋸山の地獄のぞき。切り立った岩がけの先につき出た岩場と、眼下の東京湾。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：眼下の森を雲の影が流れ、東京湾がきらめく。遠くはかすむ。がけの上の木のゆれ・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nokogiri/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, hazeY: 212 });
