// 阿寒湖温泉（アイヌコタン）（2026-12-13、北海道）：大きな木のフクロウの門がむかえる、阿寒湖アイヌコタン。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：店の日よけの布が風にゆれ、夕暮れから店の灯りがともる。奥の山と通りを雲の影が流れる。エゾマツの森のゆれ・石だたみの木もれ日・とび・雲。冬は雪景色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/akankotan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
