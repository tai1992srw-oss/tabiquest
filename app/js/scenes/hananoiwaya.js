// 花の窟神社（2026-12-15、三重）：高さ45mの大きな岩をまつる、花の窟（社殿はない）。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：岩のてっぺんからわたした綱の飾りが、風にゆれる。まわりの木のゆれ・岩を流れる雲の影・とび・雲。夜は満天の星。静かなお宮
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hananoiwaya/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true });
