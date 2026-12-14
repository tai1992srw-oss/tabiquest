// 常滑やきもの散歩道（2026-12-15、愛知）：土管と焼酎びんの壁にはさまれた、常滑の坂とれんがの煙突。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：坂の道を雲の影が流れ、土管の釉薬がきらめく。坂のすみで、ねこがしっぽをゆらす。木と草のゆれ・とび・雲。夕暮れから道の灯りが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tokoname/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['neko'], from: [88, 246], to: [88, 246], s: [1, 1], dur: 99999, gap: 100000, t0: 0, fr: 18, seq: [0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0] }] });
