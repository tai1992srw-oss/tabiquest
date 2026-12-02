// 宮地嶽神社（2026-12-02、福岡）：宮地嶽神社の石段の上から、海へまっすぐのびる参道（光の道）。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：2月と10月の晴れた夕方は、夕日が海と参道を金色に光らせる「光の道」。木のゆれ・石灯籠の灯り・カモメ・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/miyajidake/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, light: ['winter', 'autumn'] });
