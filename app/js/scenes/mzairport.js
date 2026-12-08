// 宮崎ブーゲンビリア空港（2026-12-08、宮崎）：宮崎ブーゲンビリア空港の白いターミナルと、ヤシの木。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：空を旅客機が真横に飛んでいく。ヤシの木と植えこみが風にゆれ、広場にヤシの影がゆらぐ。とびが空をまう・雲。夕暮れからターミナルのガラスと街灯が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/mzairport/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, movers: [{ sprites: ['jet_r'], from: [-80, 70], to: [310, 70], s: [1, 1], dur: 700, gap: 1300, t0: 120, day: true }] });
