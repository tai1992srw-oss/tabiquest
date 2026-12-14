// 瀬戸 窯垣の小径（2026-12-15、愛知）：古い窯の道具を積みあげたもようの壁がつづく、瀬戸の小道。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：小道に木もれ日がゆらぎ、木と羊歯が風にゆれる。道のはしで、ねこがしっぽをゆらす。鳩・雲。夕暮れから壁の足もとの灯りが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kamagaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['neko'], from: [78, 322], to: [78, 322], s: [1, 1], dur: 99999, gap: 100000, t0: 0, fr: 18, seq: [0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0] }] });
