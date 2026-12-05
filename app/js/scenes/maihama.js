// 浦安の夢の国（2026-12-05、千葉）：浦安の夢の国。海ぞいのお城と、宙を走るモノレール。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：モノレールが高架の上を真横に走りぬける。ヤシと植えこみのゆれ・奥の海のきらめき・カモメ・雲。夜はお城の灯りの色がゆっくり変わる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/maihama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['monorail'], from: [-100, 199], to: [330, 199], s: [1, 1], dur: 600, gap: 1200, t0: 60 }, { sprites: ['monorail'], from: [330, 199], to: [-100, 199], s: [1, 1], dur: 600, gap: 1200, t0: 660 }] });
