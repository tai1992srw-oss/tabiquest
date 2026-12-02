// 日本橋（2026-12-02、東京）：石の二重アーチの日本橋と麒麟の像、上を通る首都高。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：川の水面のゆらぎと橋の映りこみ。夜は橋の灯りが川に映る。カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nihonbashi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
