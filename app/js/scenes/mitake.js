// 武蔵御嶽神社（御岳山）（2026-12-02、東京）：御岳山の上の武蔵御嶽神社の朱の拝殿と、オオカミの像。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：のぼりと杉がゆれ、石だたみに木もれ日がゆらぐ。とんび・雲。夕暮れから灯籠に灯り
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/mitake/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true });
