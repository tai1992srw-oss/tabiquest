// 襟裳岬（2026-12-13、北海道）：海へ長くのびる岩の列と、白い灯台の襟裳岬。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ゼニガタアザラシが岩のそばの海から顔を出す。岩に波が寄せ、海がゆらぐ。夏（6〜7月）はエゾカンゾウとハマナスが咲く。草を雲の影が流れる・カモメ・雲。夜は灯台が灯り、星がまたたく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/erimomisaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, movers: [{ sprites: ['azarashi'], from: [205, 208], to: [205, 208], s: [1, 1], dur: 99999, gap: 100000, t0: 0, day: true, clip: 'water', fr: 22, seq: [0, 0, 1, 1, 2, 1, 0, 0, 0, 1, 2, 2, 1, 0] }, { sprites: ['azarashi'], from: [214, 226], to: [214, 226], s: [1, 1], dur: 99999, gap: 100000, t0: 0, day: true, clip: 'water', fr: 26, seq: [1, 0, 0, 0, 1, 2, 2, 1, 0, 0] }] });
