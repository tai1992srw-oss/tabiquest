// 飛鳥寺（飛鳥大仏）（2026-12-11、奈良）：飛鳥寺の本堂と、入鹿の首塚の五輪塔。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：秋（9月下旬）はあぜに彼岸花が咲く。田の稲が風にゆれ（秋は黄金色、冬は刈りあと）、田畑と丘を雲の影が流れる。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/asukadera/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
