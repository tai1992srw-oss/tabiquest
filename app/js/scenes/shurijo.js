// 首里城（2026-12-13、沖縄）：よみがえった朱色の首里城の正殿と、向かい合う石の龍の柱。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：夜は正殿がライトアップされて、赤と金がうかび上がる。御庭と屋根を雲の影が流れ、敷石に木もれ日がゆらぐ。木のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shurijo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true });
