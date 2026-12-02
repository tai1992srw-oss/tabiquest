// 小倉城（2026-12-02、福岡）：小倉城の天守（唐造り）と石垣、庭の池。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春は桜が咲き、花びらが舞う。池の水面のゆらぎ・松と桜のゆれ・とんび・雲。夜は天守のライトアップ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kokura/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 72], sway: true, clouds: true, leaves: true, petals: { seasons: ['spring'], cols: ['#f9d6e0', '#ffffff', '#f4bfd0'], n: 16, x: [0, 228], y: 40 } });
