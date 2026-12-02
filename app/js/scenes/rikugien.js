// 六義園（2026-12-02、東京）：六義園の大きな池と中の島、石の橋と茶屋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の水面のゆらぎと映りこみ。木と松のゆれ。春はつつじが咲き、秋はもみじが赤くなって落ち葉が舞う。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/rikugien/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
