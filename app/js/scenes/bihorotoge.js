// 美幌峠（2026-12-13、北海道）：美幌峠から見下ろす、屈斜路湖と中島。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：秋の朝は湖に雲海がわいて、ゆっくり流れる。峠のササが風にゆれる。丘と湖を雲の影が流れる・とび・雲。冬は湖がこおって、いちめんの雪。夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/bihorotoge/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, haze: { times: ['morning'], seasons: ['autumn'], per: 300, lo: .7, hi: 1 } });
