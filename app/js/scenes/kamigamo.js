// 上賀茂神社（2026-12-10、京都）：上賀茂神社の細殿と、円すいの立砂。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：木のゆれ・白い砂を雲の影が流れる・鳩・雲。夕暮れから灯籠が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kamigamo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
