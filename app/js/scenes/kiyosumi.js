// 清澄庭園（2026-12-02、東京）：清澄庭園の大きな池と磯わたり、池の上の涼亭。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の水面のゆらぎ・松のゆれ・カモメ・雲。夜は涼亭の灯りが池に映る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kiyosumi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true });
