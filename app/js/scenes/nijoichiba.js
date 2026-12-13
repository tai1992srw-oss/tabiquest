// 二条市場（2026-12-13、北海道）：かにやいくら、うにがならぶ札幌の二条市場。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：店先ののれんと日よけがゆれる。夕暮れから裸電球が灯ってゆらぐ。通りを雲の影が流れる。カモメ・雲。冬は屋根に雪がつもる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nijoichiba/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
