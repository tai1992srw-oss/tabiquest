// さいたま新都心の大きなアリーナ（2026-12-05、埼玉）：さいたま新都心の大きなアリーナと、けやきの広場。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜はガラスのかべの灯りの色が順に変わる。けやきのゆれ（秋は色づき、冬は枝）・広場の木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/arena/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
