// 大和葛城山（2026-12-11、奈良）：大和葛城山の山頂の、つつじの株がならぶ斜面。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：5月は斜面いちめんのつつじがまっ赤に咲く。つつじの株が風にゆれ、山を雲の影が流れる。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/katsuragi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
