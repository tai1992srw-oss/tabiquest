// 油津の堀川運河（2026-12-01）：石積みの岸と石橋の油津・堀川運河。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：運河の水面がきらめき、夕暮れは夕焼けが映ってゆらめく。カモメが飛ぶ・木のゆれ。夕暮れは運河に夕焼けが映り、夜は街灯がともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/aburatsu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [44, 76], sway: true, swayAll: true, clouds: true });
