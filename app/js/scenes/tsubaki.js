// 椿大神社（2026-12-15、三重）：杉の大木の参道と、椿大神社の拝殿、小さな滝。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：細い滝が落ち、水面がゆらぐ。冬から春は椿の花が咲く。杉の森のゆれ・参道の木もれ日・鳩・雲。夕暮れから石灯籠が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tsubaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.04 }, gulls: [52, 84], sway: true, clouds: true });
