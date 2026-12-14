// 白糸の滝（富士宮）（2026-12-15、静岡）：がけ一面から白い糸のような水がおちる、富士宮の白糸の滝。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：何百もの白い糸のような水と、左の太い滝がおちつづける。青い滝つぼがゆらいできらめく。秋はがけの上の木が色づいて葉が舞う。木のゆれ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/fujishiraito/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, swayAll: true, clouds: true, leaves: true });
