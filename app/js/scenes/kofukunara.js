// 興福寺（2026-12-11、奈良）：猿沢池ごしに見る、興福寺の五重塔と柳。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：柳が風にゆれ、池の水面がゆらいで五重塔の映りこみがゆれる。鳩・雲。夕暮れから五重塔がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kofukunara/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
