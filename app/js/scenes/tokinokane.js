// 時の鐘（川越）（2026-12-04、埼玉）：川越の時の鐘と、蔵造りの町並み。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：のれんとのぼりがゆれ、木がゆれる（秋は色づき、冬は葉を落とす）。石だたみの木もれ日・鳩・雲。夕暮れから店と街灯が灯る。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tokinokane/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
