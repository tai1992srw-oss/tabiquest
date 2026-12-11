// 當麻寺（2026-12-11、奈良）：當麻寺の本堂と、東と西の2つの三重塔。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春（4月下旬）はぼたんが咲く。木と松がゆれる。鳩・雲。夕暮れから塔と本堂が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/taimadera/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
