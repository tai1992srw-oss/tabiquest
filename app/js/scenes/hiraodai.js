// 平尾台（2026-12-02、福岡）：白い石灰岩が羊の群れのようにならぶ平尾台のカルスト台地。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：草原が風にゆれ、丘と石灰岩の上を雲の影が流れる。とんび・雲。草は秋に黄金色、冬は枯れ色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hiraodai/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
