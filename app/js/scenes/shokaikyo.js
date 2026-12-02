// 筑後川昇開橋（2026-12-02、福岡）：筑後川にかかる朱色の昇開橋（旧筑後川橋梁）。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：まん中の橋げたが、2本の塔のあいだをゆっくり上がって、また下りる。川面のゆらぎ・岸の草のゆれ・とんび・雲。夜はライトアップ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shokaikyo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['span'], from: [116, 225], to: [116, 172], s: [1, 1], pp: true, hold: 260, dur: 720, gap: 720, t0: 0, z: 1.1 }] });
