// 八丁味噌の蔵の町（八帖町）（2026-12-15、愛知）：木おけに石を積んだ、八丁味噌の蔵がならぶ道。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：蔵の屋根のけむり出しから、豆をむす湯気が上がる。のれんが風にゆれ、道を雲の影が流れる。鳩・雲。夕暮れから蔵の中の灯りが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hatcho/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, smoke: [[119, 100], [122, 97]], smokeCol: '228,232,240' });
