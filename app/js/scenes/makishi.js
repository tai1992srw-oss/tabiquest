// 第一牧志公設市場（2026-12-13、沖縄）：新しくなった第一牧志公設市場と、店先の南の魚や果物。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：無地の旗とのれんが風にゆれ、裸電球の灯りがゆらぐ（夕暮れから明るくなる）。通りを雲の影が流れる。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/makishi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true });
