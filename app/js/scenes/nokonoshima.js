// 能古島（アイランドパーク）（2026-12-02、福岡）：能古島アイランドパークの花畑と博多湾、むこうに福岡の街。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春は菜の花と桜、秋はコスモスが咲く（咲く季節だけ）。フェリーが博多湾を真横に横切る。花畑のゆれ・水面のゆらぎ・とんび・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nokonoshima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, boat: true, boatDay: true });
