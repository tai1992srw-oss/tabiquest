// 箱根湯本温泉（2026-12-09、神奈川）：箱根湯本の早川と石の橋、川ぞいの温泉宿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：宿の屋根のあいだから湯けむりが立ちのぼる。早川が流れ、早瀬の白い水がくだける。のぼりと木のゆれ・とびが空をまう・雲。夕暮れから宿の窓が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yumoto/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, steam: [[110, 125], [156, 150]] });
