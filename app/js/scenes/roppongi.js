// 六本木ヒルズ（2026-12-02、東京）：六本木ヒルズの森タワー。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：森タワーのガラスを雲の影が流れ、夜は窓が灯る。木のゆれ・鳩・雲・夜の飛行機の灯り
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/roppongi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, planes: [14, 50] });
