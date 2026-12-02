// 柳川（御花・川下り）（2026-12-02、福岡）：柳川の掘割。柳と白かべの蔵、むこうに御花の洋館。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：どんこ舟が掘割を真横に進む。柳のゆれ・水面のゆらぎと映りこみ・とんび・雲。柳は秋に黄ばみ、冬は葉を落とす
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yanagawa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, boat: true, boatDay: true, boatDir: -1 });
