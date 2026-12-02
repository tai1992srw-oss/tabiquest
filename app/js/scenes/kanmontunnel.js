// 関門トンネル人道（2026-12-02、福岡）：海の下の関門トンネル人道と、床の県境の線。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：天井の照明がゆらぎ、床に映る灯りと海の色の帯がゆらめく（海の下のトンネル）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kanmontunnel/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 } });
