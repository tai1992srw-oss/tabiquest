// 函館山（山頂展望台）（2026-12-13、北海道）：函館山の山頂から見下ろす、両側を海にはさまれた函館の街。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は街の灯りが一面にまたたく。船が函館湾を真横に進む。昼は街を雲の影が流れ、2つの海がきらめく。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hakodateyama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['gyosen'], from: [-50, 178], to: [280, 178], s: [1, 1], dur: 2400, gap: 6600, t0: 200, day: true, clip: 'water' }, { sprites: ['gyosen'], from: [280, 178], to: [-50, 178], s: [1, 1], dur: 2400, gap: 6600, t0: 3500, day: true, clip: 'water' }] });
