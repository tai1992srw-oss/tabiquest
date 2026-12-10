// 伏見の酒蔵（寺田屋）（2026-12-10、京都）：伏見の濠川と、白かべと焼き板の酒蔵、柳。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：十石舟が濠川を真横に進む。川の水面がゆらぎ、酒蔵の映りこみがゆれる。柳のゆれ・鳩・雲。夕暮れから川ぞいの灯りが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/fushimi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['jikkokubune'], from: [-50, 270], to: [280, 270], s: [1, 1], dur: 1300, gap: 900, t0: 0, day: true, clip: 'water' }, { sprites: ['jikkokubune'], from: [280, 270], to: [-50, 270], s: [1, 1], dur: 1300, gap: 900, t0: 1100, day: true, clip: 'water' }] });
