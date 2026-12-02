// 浜離宮恩賜庭園（2026-12-02、東京）：浜離宮の潮入の池と中島の御茶屋、うしろに汐留のビル。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の水面のゆらぎ（海の水の池）・松と木のゆれ・カモメ・雲。夜は汐留のビルの窓が池に映る。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hamarikyu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, planes: [14, 50] });
