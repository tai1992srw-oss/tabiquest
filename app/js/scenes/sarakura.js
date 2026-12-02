// 皿倉山（展望台）（2026-12-02、福岡）：皿倉山の山頂から、北九州の街と洞海湾、若戸大橋を見下ろす。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は北九州の街の灯りがまたたき（新日本三大夜景）、飛行機の灯りが横切る。昼は街の上を雲の影が流れる。海の水面・木のゆれ・とんび
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sarakura/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, planes: [36, 70] });
