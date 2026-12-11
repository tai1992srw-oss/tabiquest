// 有馬温泉（2026-12-11、兵庫）：有馬温泉の天神泉源と、古い温泉街。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：泉源から湯けむりが立ちのぼる。木のゆれ・とびが空をまう・雲。夕暮れから坂道の灯りが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/arima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, fume: [[112, 224]] });
