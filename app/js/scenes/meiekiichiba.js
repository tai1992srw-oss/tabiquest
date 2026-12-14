// 柳橋中央市場（2026-12-15、愛知）：うしろに高いビルがそびえる、駅前の魚の市場。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：食堂のなべから湯気が上がる。日よけとのれんが風にゆれ、裸電球の灯りがゆらぐ。通りを雲の影が流れる。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/meiekiichiba/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, steam: [[204, 212], [218, 208], [196, 244], [204, 212], [218, 208]], hazeY: 95 });
