// 六角橋商店街（2026-12-09、神奈川）：六角橋商店街の、古い店がならぶせまいアーケード。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：つるした布の旗がゆれ、灯りがゆらぐ。店先でねこがひと休み（屋内なので、時間と天気は変わらない）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/rokkakubashi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, indoor: true, sway: true, movers: [{ sprites: ['neko'], from: [52, 300], to: [52, 300], s: [1, 1], dur: 99999, gap: 100000, t0: 0, fr: 18, seq: [0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0] }] });
