// 小樽のオルゴールの店（堺町通り）（2026-12-13、北海道）：小樽の古いれんがのオルゴールの店と、蒸気時計。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：蒸気時計のてっぺんから白い蒸気がふき出す。夕暮れかられんがの建物の窓と街灯が灯る。木のゆれ・広場の木もれ日・鳩・雲。冬は雪景色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/orgeldo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true, smoke: [[70, 217], [70, 216]], smokeCol: '240,242,246' });
