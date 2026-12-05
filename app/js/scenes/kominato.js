// 飯給駅（菜の花の駅）（2026-12-05、千葉）：飯給駅の、田んぼの中の小さな駅とローカル線。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ディーゼルカーが駅の前を真横に走りぬける。田んぼの稲と木がゆれる。とびが空をまう・雲。春は線路ぞいに菜の花が咲く
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kominato/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['kominato'], from: [-160, 237], to: [390, 237], s: [1, 1], dur: 760, gap: 1500, t0: 80 }, { sprites: ['kominato'], from: [390, 237], to: [-160, 237], s: [1, 1], dur: 760, gap: 1500, t0: 900 }] });
