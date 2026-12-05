// ふなばしアンデルセン公園（2026-12-05、千葉）：デンマーク風の公園の、大きな風車とかやぶき屋根の家、池。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：風車の羽根がゆっくり回る。池の水面のゆらぎ（風車の映りこみがゆれる）・木のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/andersen/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['wm_andersen'], from: [126, 177], to: [126, 177], s: [1, 1], spin: 900, dur: 900, gap: 900, z: 2 }] });
