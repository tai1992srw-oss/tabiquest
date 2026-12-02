// 豊洲のデジタルアートの館（2026-12-02、東京）：豊洲のデジタルアートの館の中の、水の床に虹色の光が広がる暗い部屋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：水の床の虹色の光の帯がなめらかに流れ、水面がゆらぐ。天井の灯りがゆっくり明るくなったり暗くなったりする（屋内なので空と天気は変わらない）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/teamlab/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, indoor: true });
