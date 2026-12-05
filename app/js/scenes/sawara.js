// 佐原の町並み（2026-12-05、千葉）：佐原の小野川と柳、古い商家の町並み、じゃあじゃあ橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：川べりの柳が風にゆれ、川の水面に柳と家が映ってゆらぐ。石だたみの木もれ日・鳩・雲。夕暮れから家の灯りが川に映る。柳は秋に黄ばみ、冬は葉を落とす
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sawara/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
