// 壺屋やちむん通り（2026-12-13、沖縄）：焼きものの店とシーサーがならぶ、壺屋やちむん通り。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：店先ののれんと風鈴が風にゆれる。ガジュマルのゆれ・石だたみの木もれ日・鳩・雲。夕暮れから店の灯りがともって、やちむんを照らす
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yachimun/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true });
