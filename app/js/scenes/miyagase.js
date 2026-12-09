// 宮ヶ瀬湖（宮ヶ瀬ダム）（2026-12-09、神奈川）：宮ヶ瀬ダムの大きなコンクリートの壁と、観光放流。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ダムの放流：白い水の柱がいきおいよく流れ落ち、下の水面がゆらぐ。山の木のゆれ・芝生の木もれ日・とびが空をまう・雲。夜はダムがライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/miyagase/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
