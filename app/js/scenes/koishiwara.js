// 小石原焼の里（2026-12-02、福岡）：小石原焼の窯元の登り窯と、器のならぶ店。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：店ののれんがゆれ、夕暮れから行灯が灯る。杉と木のゆれ・とんび・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/koishiwara/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
