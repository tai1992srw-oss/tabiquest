// 祇園（花見小路）（2026-12-10、京都）：祇園の花見小路の、お茶屋の町家がならぶ石だたみの通り。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：のれんとすだれが風にゆれる。夕暮れから軒の行灯が灯り、石だたみに映る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hanamikoji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
