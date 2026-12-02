// 等々力渓谷（2026-12-02、東京）：等々力渓谷の小川と木かげの道、上をわたる赤い橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：不動の滝の細い水すじが落ち、小川が流れ、木がゆれ、小道に木もれ日がゆらぐ。秋は紅葉。鳩
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/todoroki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, leaves: true });
