// 志摩のスペインの町のテーマパーク（2026-12-15、三重）：だいだい色のかべの広場とふん水、丘の上の石の城。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ふん水の水が落ち、赤と黄色の旗が風にゆれる。ヤシとオリーブのゆれ・広場を流れる雲の影・鳩・雲。夕暮れから街灯と城が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shimaspain/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
