// 掛川城（2026-12-15、静岡）：丘の上に立つ白い掛川城の天守と、逆川。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春は川ぞいの桜が咲いて花びらが舞う。川がゆらいで、天守の映りこみがゆれる。かもが川を真横に泳ぐ。木のゆれ・鳩・雲。夜は天守がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kakegawajo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 130], y: 60 }, leaves: true, movers: [{ sprites: ['kamo_s'], from: [-10, 281], to: [240, 281], s: [1, 1], dur: 520, gap: 1560, t0: 0, day: true, clip: 'water' }, { sprites: ['kamo_s'], from: [240, 281], to: [-10, 281], s: [1, 1], dur: 520, gap: 1560, t0: 780, day: true, clip: 'water' }] });
