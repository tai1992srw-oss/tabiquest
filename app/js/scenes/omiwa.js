// 大神神社（2026-12-11、奈良）：大神神社の大鳥居と、うしろの三輪山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ご神体の三輪山の山はだに、朝の霧がたなびく。森がゆれる。とびが空をまう・雲。夕暮れから大鳥居がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/omiwa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, haze: { times: ['morning'], per: 300, lo: .7, hi: 1 } });
