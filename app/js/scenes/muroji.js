// 室生寺（2026-12-11、奈良）：室生寺の、杉の森の中の小さな五重塔。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春（4月下旬〜5月上旬）は石段のわきのしゃくなげが咲く。杉の森の奥を霧が流れる。杉と木がゆれ、石段に木もれ日がゆらぐ。秋はもみじが色づく。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/muroji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, haze: { times: ['morning'], per: 300, lo: .7, hi: 1 } });
