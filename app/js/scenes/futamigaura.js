// 桜井二見ヶ浦（夫婦岩）（2026-12-02、福岡）：海に立つ白い鳥居と、しめ縄で結ばれた夫婦岩。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：浜に波が寄せては返し、沖がきらめく。夕暮れは海に夕日が映る。カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/futamigaura/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true });
