// 東寺（2026-12-10、京都）：東寺の木造の五重塔と、瓢箪池。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の水面がゆらいで五重塔の映りこみがゆれる。松のゆれ・鳩・雲。夕暮れから塔がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/toji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
