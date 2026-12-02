// キャナルシティ博多（2026-12-02、福岡）：キャナルシティ博多の運河と噴水、曲線の建物。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：運河の噴水が上がり、水面がゆらぐ。夜はバルコニーの灯りがまたたく。植えこみのゆれ・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/canalcity/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, clouds: true });
