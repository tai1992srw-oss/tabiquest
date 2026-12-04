// 高麗神社（2026-12-04、埼玉）：高麗神社の拝殿と、両わきの将軍標。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：杉と木がゆれ、拝殿の白い幕がゆれる。石だたみの木もれ日・鳩・雲。夕暮れから石灯籠が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/koma/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
