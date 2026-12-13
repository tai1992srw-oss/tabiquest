// 八幡坂（2026-12-13、北海道）：函館の港までまっすぐ下る八幡坂。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：坂の下を市電が真横に横切る。港の水面がきらめく。並木のゆれ（秋は色づいて葉が舞う）・カモメ・雲。夕暮れから街灯が灯り、冬の夜は並木の電球がかがやく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hachimanzaka/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['shiden_hk_s'], from: [40, 279], to: [182, 279], s: [1, 1], dur: 260, gap: 1480, t0: 60, clip: true }, { sprites: ['shiden_hk_s'], from: [182, 279], to: [40, 279], s: [1, 1], dur: 260, gap: 1480, t0: 800, clip: true }] });
