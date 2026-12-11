// 生駒山上遊園地（2026-12-11、奈良）：生駒山の上の古い遊園地の、飛行機の乗り物の塔と観覧車。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は乗り物の電球がまたたき、ふもとの大阪の街の灯りがまたたく。木のゆれ・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ikomasanjo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
