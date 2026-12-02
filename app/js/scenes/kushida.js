// 櫛田神社（2026-12-02、福岡）：櫛田神社の拝殿と大銀杏、右に飾り山笠。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：軒のちょうちんがゆれて、夕暮れから灯る。大銀杏のゆれ（秋は黄葉、冬は葉を落とす）・石だたみの木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kushida/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
