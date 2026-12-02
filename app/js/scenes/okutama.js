// 奥多摩湖（小河内ダム）（2026-12-02、東京）：小河内ダムの上から見る奥多摩湖と山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：湖面のゆらぎときらめき。山を雲の影が流れ、手前の木がゆれる。秋は山が紅葉する。とんび・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/okutama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
