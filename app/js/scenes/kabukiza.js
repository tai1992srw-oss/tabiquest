// 歌舞伎座（2026-12-02、東京）：桃山風の大屋根の歌舞伎座と、うしろのタワー。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：のぼりとちょうちんがゆれ、夕暮れから灯る。うしろのタワーの窓が灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kabukiza/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
