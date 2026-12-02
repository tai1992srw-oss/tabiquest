// 大濠公園（2026-12-02、福岡）：大濠公園の大きな池と、浮見堂・島の橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：スワンボートが池を真横に進む。池の水面のゆらぎ・柳のゆれ・カモメ・雲。夜は岸の灯りが池に映る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ohori/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, boat: true, boatDay: true });
