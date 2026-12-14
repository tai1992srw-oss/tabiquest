// 清水港（河岸の市）（2026-12-15、静岡）：まぐろや桜えびがならぶ清水港の市場と、港のむこうの富士山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：漁船が港を真横に進む。赤・黄・緑の旗と、店の青いのれんがゆれる。海がゆらいできらめく。木のゆれ・カモメ・雲。夕暮れから店と港の灯りがともり、富士山は冬と春だけ雪をかぶる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shimizuko/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['gyosen'], from: [40, 236], to: [250, 236], s: [1, 1], dur: 620, gap: 1800, t0: 0, day: true, clip: 'water' }, { sprites: ['gyosen'], from: [250, 236], to: [40, 236], s: [1, 1], dur: 620, gap: 1800, t0: 900, day: true, clip: 'water' }] });
