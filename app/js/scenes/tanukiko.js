// 田貫湖（2026-12-15、静岡）：田貫湖のしずかな水面にうつる、さかさ富士。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：湖がゆらいで、さかさ富士がゆれる。かもが湖を真横に泳ぐ。秋は枝のもみじが赤くなる。とび・雲。富士山は冬と春だけ雪をかぶり、湖にもうつる。晴れた夜は星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tanukiko/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, stars: true, movers: [{ sprites: ['kamo'], from: [-50, 283], to: [280, 283], s: [1, 1], dur: 620, gap: 1840, t0: 0, day: true, clip: 'water' }, { sprites: ['kamo'], from: [280, 283], to: [-50, 283], s: [1, 1], dur: 620, gap: 1840, t0: 920, day: true, clip: 'water' }] });
