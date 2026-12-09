// 湯河原温泉（2026-12-09、神奈川）：湯河原の千歳川と木の橋、川ぞいの古い温泉宿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：宿のあいだから湯けむりが立ちのぼる。千歳川が流れ、のれんと木がゆれる。石だたみの木もれ日・とびが空をまう・雲。夕暮れから宿の窓が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yugawara/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, steam: [[128, 148], [179, 112]] });
