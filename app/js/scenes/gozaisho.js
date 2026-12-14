// 湯の山温泉のロープウエイ（御在所岳）（2026-12-15、三重）：御在所岳の谷にそびえる、高さ61mの白い鉄塔。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：赤いゴンドラが空を真横にわたる。山を雲の影が流れる。木のゆれ（秋は紅葉して葉が舞う）・とび・雲。冬は木がまっ白な樹氷になる。夜は四日市の街の灯りがまたたく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/gozaisho/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['gondola'], from: [-30, 77], to: [258, 77], s: [1, 1], dur: 900, gap: 2400, t0: 0, day: true }, { sprites: ['gondola'], from: [258, 77], to: [-30, 77], s: [1, 1], dur: 900, gap: 2400, t0: 1200, day: true }] });
