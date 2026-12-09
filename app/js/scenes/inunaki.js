// 犬鳴山温泉（2026-12-10、大阪）：犬鳴山の行者の滝と赤い橋、山の中の七宝瀧寺。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：滝の白い水が流れ落ち、渓流がゆらぐ。宿から湯けむりが立ちのぼり、のぼりがゆれる。もみじのゆれ（秋は紅葉）と葉が舞う・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/inunaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, steam: [[218, 232]] });
