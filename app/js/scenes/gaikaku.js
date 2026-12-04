// 首都圏外郭放水路（2026-12-04、埼玉）：首都圏外郭放水路の調圧水槽。巨大な柱がならぶ地下の空間。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：床の水たまりがゆらぎ、柱の映りこみがゆれる。天井からの光の中をほこりがただよう（屋内なので空と天気は変わらない）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/gaikaku/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, indoor: true, steam: [[110, 120]] });
