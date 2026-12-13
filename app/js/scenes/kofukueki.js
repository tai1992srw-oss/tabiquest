// 幸福駅（2026-12-13、北海道）：ピンクのきっぷがかべいちめんにはられた幸福駅と、オレンジ色の古い列車。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：駅舎のかべのきっぷが風にゆれる。草地を雲の影が流れる。木のゆれ（秋は色づいて葉が舞う）・とび・雲。夕暮れから駅の灯りと列車の窓が灯る。冬は雪景色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kofukueki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
