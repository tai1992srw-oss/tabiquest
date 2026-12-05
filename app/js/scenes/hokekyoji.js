// 中山法華経寺（2026-12-05、千葉）：中山法華経寺の朱ぬりの門と、五重塔。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：門の奥からお線香のけむりが立ちのぼる。松と木のゆれ・石だたみの木もれ日・鳩・雲。夕暮れから石灯籠が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hokekyoji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, smoke: [[128, 262]], smokeCol: '118,116,126' });
