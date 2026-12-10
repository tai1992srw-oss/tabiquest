// 夕日ヶ浦温泉（2026-12-10、京都）：日本海に面した夕日ヶ浦の砂浜。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：波が砂浜に寄せてはかえす。沖のきらめき・岬の木のゆれ・カモメ・雲。夕方は海に夕日がしずむ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yuhigaura/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
