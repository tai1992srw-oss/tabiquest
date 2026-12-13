// 余市のウイスキー蒸溜所（2026-12-13、北海道）：余市の、石づくりのウイスキー蒸溜所の正門と赤い屋根。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：蒸溜所のえんとつからうすいけむりが上がる。木のゆれ（秋は色づいて葉が舞う）・広場の木もれ日・とび・雲。夕暮れから窓が灯る。冬は雪景色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yoichi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, smoke: [[15, 148], [16, 148], [17, 148]], smokeCol: '226,228,236' });
