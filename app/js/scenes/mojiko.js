// 門司港レトロ（2026-12-02、福岡）：門司港レトロ。赤れんがの旧門司税関と港、跳ね橋ブルーウィングもじ、遠くに関門橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遊覧船が港を真横に横切る。港の水面のゆらぎときらめき・カモメ・街路樹のゆれ・雲。夜は建物のライトアップと街灯
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/mojiko/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, boat: true, boatDay: true });
