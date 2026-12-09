// 到着したときの時間帯・天気・季節を自動で取る
// 天気は Open-Meteo（登録なし）。送る座標は小数2桁（約1km）に丸める
import { settings, mode } from './store.js';
import { seasonOf } from './places.js';

const round2 = x => Math.round(x * 100) / 100;

// WMO の天気コード → 晴れ・曇り・雨・雪
// 2026-12-08 くりた（高千穂峡で）「晴れてるのに曇り認定なのさみしい」：前はコード2（ところどころ雲）から曇りにしていた。
//   気象庁の決まりに合わせて、雲の量（cover：空の何％が雲か）が 80％ までは晴れ、それより多いと曇り。雲の量がわからないときは、コード3（ほぼ雲）からを曇り
export function weatherOf(code, cover = null) {
  if (code == null) return 'unknown';
  if (code <= 3) return cover != null ? (cover <= 80 ? 'clear' : 'cloudy') : (code <= 2 ? 'clear' : 'cloudy');
  if (code <= 48) return 'cloudy';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  return 'rain';
}

// 時間帯の本当の区分（朝・昼・夕暮れ・夜）。日の出・日の入りがわかればそれで、なければ時刻で
export function timeOfDay(now, sun) {
  const h = now.getHours() + now.getMinutes() / 60;
  if (sun) {
    const rise = sun.rise.getHours() + sun.rise.getMinutes() / 60, set = sun.set.getHours() + sun.set.getMinutes() / 60;
    if (h < rise - .5 || h >= set + .75) return 'night';
    if (h < rise + 2) return 'morning';
    if (h >= set - 1) return 'evening';
    return 'day';
  }
  return h < 5 || h >= 19 ? 'night' : h < 8 ? 'morning' : h < 16 ? 'day' : 'evening';
}

// 名所に用意してある絵のうち、いちばん近い時間帯を選ぶ
const NEAR = { morning: ['morning', 'day', 'evening', 'night'], day: ['day', 'morning', 'evening', 'night'], evening: ['evening', 'day', 'night', 'morning'], night: ['night', 'evening', 'morning', 'day'] };
export const renderTime = (place, real) => NEAR[real].find(t => place.times.includes(t)) || place.times[0];

async function fetchWeather(lat, lng) {
  const u = `https://api.open-meteo.com/v1/forecast?latitude=${round2(lat)}&longitude=${round2(lng)}&current=weather_code,cloud_cover,temperature_2m&daily=sunrise,sunset&forecast_days=1&timezone=auto`;
  const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 6000);
  try {
    const r = await fetch(u, { signal: ctl.signal, cache: 'no-store' }); if (!r.ok) throw new Error(r.status);
    const j = await r.json();
    const sun = j.daily?.sunrise?.[0] ? { rise: new Date(j.daily.sunrise[0]), set: new Date(j.daily.sunset[0]) } : null;
    return { code: j.current?.weather_code ?? null, cover: j.current?.cloud_cover ?? null, temp: j.current?.temperature_2m ?? null, sun };   // temp：気温（℃。デコの「気温」のシールに使う。2026-12-10）
  } catch (e) { return null; } finally { clearTimeout(to); }
}

// place：名所、pos：位置（なければ名所の位置で天気を調べる）
export async function conditionsAt(place, pos) {
  const now = new Date(), dbg = mode() === 'debug';
  const lat = pos?.lat ?? place.lat, lng = pos?.lng ?? place.lng;
  const wantTime = dbg && settings.time !== 'auto', wantWeather = dbg && settings.weather !== 'auto';
  const w = wantTime && wantWeather ? null : await fetchWeather(lat, lng);
  const timeReal = wantTime ? settings.time : timeOfDay(now, w?.sun);
  const weather = wantWeather ? settings.weather : w ? weatherOf(w.code, w.cover) : 'unknown';
  return {
    time: renderTime(place, timeReal), timeReal, weather,
    weatherSrc: wantWeather ? 'debug' : w ? `open-meteo:${w.code}${w.cover != null ? '/' + w.cover : ''}` : 'none',
    season: dbg && settings.season && settings.season !== 'auto' ? settings.season : seasonOf(now), lat: pos?.lat ?? null, lng: pos?.lng ?? null,
    temp: w?.temp ?? null,
  };
}

// 実写の札（K-14）：位置から、空（天気）と日の出・日の入りを調べる。位置がなければ、空は「不明」
//   時間帯は、撮ったときに timeAt で出す（実写は、入口で1回調べて、そのあと何枚も撮るため）
export async function skyAt(pos) {
  const want = mode() === 'debug' && settings.weather !== 'auto';
  const w = pos ? await fetchWeather(pos.lat, pos.lng) : null;
  return { sun: w?.sun || null, weather: want ? settings.weather : w ? weatherOf(w.code, w.cover) : 'unknown', weatherSrc: want ? 'debug' : w ? `open-meteo:${w.code}${w.cover != null ? '/' + w.cover : ''}` : 'none' };
}
export const timeAt = (now, sun) => (mode() === 'debug' && settings.time !== 'auto' ? settings.time : timeOfDay(now, sun));

// 描くときの天気（不明は晴れで描く）
export const drawWeather = w => (w === 'rain' || w === 'snow' || w === 'cloudy' ? w : 'clear');
