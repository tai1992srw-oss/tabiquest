// 天王寺動物園（2026-12-10、大阪）：天王寺動物園のキリンの草原と池、奥の通天閣。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の水面がゆらぎ、草原を雲の影が流れる。夜は奥の通天閣のライトアップの色が変わる。木のゆれ・からすが空を横切る・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tennojizoo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
