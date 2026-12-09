// 野毛山動物園（2026-12-09、神奈川）：野毛山動物園の、フラミンゴの池とキリン。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：フラミンゴの池の水面がゆらぐ。木と植えこみのゆれ・道の木もれ日・鳩・雲。夕暮れから園内の灯り
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nogeyama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
