// 湯島天満宮（湯島天神）（2026-12-02、東京）：湯島天満宮の本殿と、絵馬かけ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：軒のつり灯籠がゆれ、夕暮れから灯る。木のゆれ・石だたみの木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yushima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
