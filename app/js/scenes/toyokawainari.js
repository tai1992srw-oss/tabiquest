// 豊川稲荷（2026-12-15、愛知）：赤い前かけの石のきつねが、数百もならぶ豊川稲荷の霊狐塚。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：紅白ののぼりが風にゆれる。石だたみに木もれ日がゆらぎ、杉がゆれる。雲。夜は小さなろうそくの灯りが石のきつねをてらす
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/toyokawainari/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, clouds: true });
