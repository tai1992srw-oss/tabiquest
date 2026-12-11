// 信貴山朝護孫子寺（2026-12-11、奈良）：信貴山朝護孫子寺の大きな張り子の虎と、のぼりの参道。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：のぼりが風にゆれる。木がゆれる（秋はもみじが色づく）。とびが空をまう・雲。夕暮れから本堂と灯籠が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shigisan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
