// 識名園（2026-12-13、沖縄）：石のアーチ橋と六角堂が池にうつる、琉球の庭・識名園。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：池の水面がゆらいで、橋と御殿の映りこみがゆれる。白い大きなチョウ（オオゴマダラ）が真横に飛ぶ。ガジュマルのゆれ・木もれ日・雲。夕暮れから御殿が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shikinaen/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, swayAll: true, clouds: true, movers: [{ sprites: ['ogomadara'], from: [-20, 196], to: [248, 196], s: [1, 1], dur: 900, gap: 2800, t0: 100, day: true, fr: 5 }, { sprites: ['ogomadara'], from: [248, 196], to: [-20, 196], s: [1, 1], dur: 900, gap: 2800, t0: 1500, day: true, fr: 5 }] });
