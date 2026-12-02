// 皇居東御苑（江戸城跡）（2026-12-02、東京）：皇居東御苑の本丸の芝生と、江戸城の天守台の石垣。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：本丸の広い芝生と天守台の石垣を雲の影が流れる。木のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kokyo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true });
