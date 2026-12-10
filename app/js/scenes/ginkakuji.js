// 銀閣寺（慈照寺）（2026-12-10、京都）：銀閣（慈照寺の観音殿）と、白い砂の銀沙灘・向月台。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の水面がゆらぐ。松と木のゆれ・砂の庭を雲の影が流れる・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ginkakuji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
