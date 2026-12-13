// 摩周湖（第一展望台）（2026-12-13、北海道）：深い青の摩周湖と、まんなかの小さなカムイッシュ島、摩周岳。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：湖から霧がわいて、ゆっくり流れる（夏の朝）。深い青の水面がゆらいできらめく。山はだを雲の影が流れる・木のゆれ（秋は色づく）・とび・雲。夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/mashuko/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, haze: { times: ['morning'], seasons: ['summer'], per: 300, lo: .7, hi: 1 } });
