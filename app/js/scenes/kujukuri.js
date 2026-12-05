// 九十九里浜（片貝海岸）（2026-12-05、千葉）：九十九里浜の、まっすぐにつづく砂浜と太平洋の波。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：太平洋の長い波がつぎつぎと寄せてくる。松と浜の草のゆれ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kujukuri/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
