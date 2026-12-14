// 伊東温泉（東海館）（2026-12-15、静岡）：松川ぞいに立つ、木造三階建ての古い温泉宿の東海館。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：松川がゆらいで、東海館の映りこみがゆれる。かもが川を真横に泳ぐ。柳の枝がゆれる。遊歩道の木もれ日・鳩・雲。夕暮れから障子の窓が金色に灯って、川にうつる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tokaikan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['kamo'], from: [-50, 280], to: [280, 280], s: [1, 1], dur: 600, gap: 1760, t0: 0, day: true, clip: 'water' }, { sprites: ['kamo'], from: [280, 280], to: [-50, 280], s: [1, 1], dur: 600, gap: 1760, t0: 880, day: true, clip: 'water' }] });
