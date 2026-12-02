// 東京ドーム（2026-12-02、東京）：白い屋根の東京ドームと、ホテルの塔。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ドームがやわらかく明るくなったり暗くなったりし、夜は観覧車の灯りの色が順に変わる。木のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tokyodome/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
