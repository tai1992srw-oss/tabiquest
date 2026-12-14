// 沼津港（2026-12-15、静岡）：高い通路でつながった2本の塔の水門「びゅうお」と、ひものの店がならぶ沼津港。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：漁船が内港を真横に進む。海がゆらいできらめく。店の日よけ・木のゆれ・カモメ・雲。夕暮れから水門の通路が青白く光って、海にうつる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/numazuko/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['gyosen'], from: [-50, 266], to: [280, 266], s: [1, 1], dur: 600, gap: 1760, t0: 0, day: true, clip: 'water' }, { sprites: ['gyosen'], from: [280, 266], to: [-50, 266], s: [1, 1], dur: 600, gap: 1760, t0: 880, day: true, clip: 'water' }] });
