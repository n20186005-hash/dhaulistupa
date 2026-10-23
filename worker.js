/**
 * Cloudflare Worker — entry point for the manual `wrangler deploy`.
 *
 * Serves the static Astro build from ./dist (via the ASSETS binding) and a
 * single server-side endpoint, /api/weather, which:
 *   1. fetches current conditions + a 7-day forecast (incl. UV, wind gusts,
 *      humidity) from the public meteorological service,
 *   2. maps raw WMO codes to readable text + an icon,
 *   3. derives a tourist-facing advice engine (risk / outfit / activity / items)
 *      tuned for a hilltop monument beside a river (not a generic city forecast),
 *   4. caches the transformed response in the Cloudflare Cache API.
 *
 * The upstream needs no key and is fetched entirely on the server; the
 * front-end only ever renders the resulting plain-language suggestions.
 */

const PLACE = { lat: 20.1924285, lon: 85.839466, name: 'Dhauli Shanti Stupa' };
const CACHE_TTL = 1800; // seconds — refresh at most every 30 min
const UPSTREAM_TTL = 600; // ask Cloudflare edge to cache the upstream response

const OPEN_METEO = `https://api.open-meteo.com/v1/forecast?latitude=${PLACE.lat}&longitude=${PLACE.lon}`
  + `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m`
  + `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,sunrise,sunset,uv_index_max,wind_gusts_10m_max,wind_speed_10m_max`
  + `&timezone=Asia%2FKolkata&forecast_days=7&wind_speed_unit=kmh&precipitation_unit=mm&temperature_unit=celsius`;

/* WMO weather interpretation codes -> {or, en, icon}. */
function wmo(code) {
  const map = {
    0: ['ପରିଷ୍କାର ଆକାଶ', 'Clear sky', '☀️'],
    1: ['ସାମାନ୍ୟ ମେଘ', 'Mainly clear', '🌤️'],
    2: ['ଆଂଶିକ ମେଘଳା', 'Partly cloudy', '⛅'],
    3: ['ମେଘଳା', 'Overcast', '☁️'],
    45: ['କୁୟାସ', 'Fog', '🌫️'],
    48: ['କୁୟାସ (ତୁଷାର)', 'Rime fog', '🌫️'],
    51: ['ହଳକା ଚିତି', 'Light drizzle', '🌦️'],
    53: ['ମଧ୍ୟମ ଚିତି', 'Drizzle', '🌦️'],
    55: ['ଘନ ଚିତି', 'Dense drizzle', '🌦️'],
    56: ['ହଳକା ବରଫ ଚିତି', 'Freezing drizzle', '🌧️'],
    57: ['ବରଫ ଚିତି', 'Freezing drizzle', '🌧️'],
    61: ['ହଳକା ବର୍ଷା', 'Light rain', '🌧️'],
    63: ['ମଧ୍ୟମ ବର୍ଷା', 'Rain', '🌧️'],
    65: ['ଭାରୀ ବର୍ଷା', 'Heavy rain', '🌧️'],
    66: ['ହଳକା ବରଫ ବର୍ଷା', 'Freezing rain', '🌧️'],
    67: ['ବରଫ ବର୍ଷା', 'Freezing rain', '🌧️'],
    71: ['ହଳକା ତୁଷାର', 'Light snow', '🌨️'],
    73: ['ତୁଷାର', 'Snow', '🌨️'],
    75: ['ଭାରୀ ତୁଷାର', 'Heavy snow', '🌨️'],
    77: ['ହିମକଣା', 'Snow grains', '🌨️'],
    80: ['ହଳକା ଝଡ଼ି', 'Rain showers', '🌦️'],
    81: ['ଝଡ଼ି', 'Rain showers', '🌧️'],
    82: ['ପ୍ରବଳ ଝଡ଼ି', 'Violent showers', '⛈️'],
    85: ['ହଳକା ତୁଷାର ଝଡ଼ି', 'Snow showers', '🌨️'],
    86: ['ତୁଷାର ଝଡ଼ି', 'Snow showers', '🌨️'],
    95: ['ବଜ୍ରପାତ ସହିତ ଝଡ଼', 'Thunderstorm', '⛈️'],
    96: ['ବଜ୍ରପାତ + ଶିଳା', 'Thunderstorm + hail', '⛈️'],
    99: ['ପ୍ରବଳ ବଜ୍ରପାତ + ଶିଳା', 'Severe thunderstorm', '⛈️'],
  };
  return map[code] || ['ଅଜଣା', 'Unknown', '🌡️'];
}

const LIGHT_RAIN = new Set([51, 53, 55, 56, 57, 61, 80]);
const HEAVY_RAIN = new Set([63, 65, 66, 67, 81, 82]);
const STORM = new Set([95, 96, 99]);
const FOG = new Set([45, 48]);
const CLEAR = new Set([0, 1]);
const CLOUDY = new Set([2, 3]);

function kmhToBeaufort(kmh) {
  const s = kmh || 0;
  if (s < 1) return 0;
  if (s < 6) return 1;
  if (s < 12) return 2;
  if (s < 20) return 3;
  if (s < 29) return 4;
  if (s < 39) return 5;
  if (s < 50) return 6;
  if (s < 62) return 7;
  if (s < 75) return 8;
  if (s < 89) return 9;
  if (s < 103) return 10;
  if (s < 117) return 11;
  return 12;
}

/* Derive tourist-facing suggestions from raw readings.
   Returns { risk:[], outfit:[], activity:[], items:[] } — only applicable
   items are included, so the page never shows empty/unused advice. */
function buildAdvice(c, d) {
  const risk = [], outfit = [], activity = [], items = [];
  const tmax = d.tmax ?? c.temp ?? 0;
  const tmin = d.tmin ?? c.temp ?? 0;
  const precip = Math.max(c.precipProb ?? 0, d.precipProb ?? 0);
  const uv = Math.max(c.uv ?? 0, d.uvMax ?? 0);
  const gust = Math.max(c.gusts ?? 0, d.gustsMax ?? 0);
  const wind = Math.max(c.wind ?? 0, d.windMax ?? 0);
  const gustLv = kmhToBeaufort(gust);
  const windLv = kmhToBeaufort(wind);
  const code = c.code;
  const hot = tmax >= 32;
  const cold = tmax <= 10;
  const bigSwing = tmax - tmin > 8;

  // ---- Risk (safety), shown only when genuinely hazardous ----
  if (STORM.has(code)) {
    risk.push({ icon: '⚡', or: 'ବଜ୍ରପାତ ସମ୍ଭାବ୍ୟ — ପାହାଡ଼ ନ ଚଢ଼ନ୍ତୁ, ଗଛ ତଳେ ଛାଇଁ ନ ରହନ୍ତୁ, ନଦୀ/ଜଳରେ ଖେଳିବେ ନାହିଁ।', en: 'Lightning risk — no hill climb, no shelter under trees, avoid water.' });
    activity.push({ icon: '🌊', or: 'ସ୍ଥାନୀୟ ସତର୍କତା ଯାଞ୍ଚ କରନ୍ତୁ; ଖୋଲା ଅଛି ବୋଲି ପୂର୍ବାଭାସରୁ ଧରନ୍ତୁ ନାହିଁ।', en: 'Check local alerts; a forecast does not establish whether an activity is open.' });
  }
  if (HEAVY_RAIN.has(code) || (d.precipSum ?? 0) >= 10) {
    risk.push({ icon: '🌧️', or: 'ବର୍ଷା ପ୍ରବଳ — ପିଚ୍ଛିଳ ଚଢ଼ାଇ ଏଡ଼ାନ୍ତୁ ଓ ସ୍ଥାନୀୟ ସତର୍କତା ଅନୁସରଣ କରନ୍ତୁ।', en: 'Heavy rain — avoid slippery climbs and follow local alerts.' });
    items.push({ icon: '🧥', or: 'ରେନକୋଟ (ଲମ୍ବା ଛତା ନୁହେଁ, ବାୟୁ ବିରୁଦ୍ଧ)', en: 'Raincoat (no long umbrella — wind)' });
  }
  if (gustLv >= 7 || windLv >= 7) {
    risk.push({ icon: '💨', or: 'ବତାସ ପ୍ରବଳ — ଖୋଲା ଉଚ୍ଚ ସ୍ଥାନ ଓ ଅସୁରକ୍ଷିତ ଗଠନ ଏଡ଼ାନ୍ତୁ।', en: 'Strong wind — avoid exposed high places and unstable structures.' });
  }
  if (FOG.has(code)) {
    risk.push({ icon: '🌫️', or: 'କୁୟାସ — ଦୃଶ୍ୟମାନତା କମ୍; ପାହାଡ଼ ଉପରୁ ଦୃଶ୍ୟ ସୀମିତ।', en: 'Fog — low visibility; hilltop views are limited.' });
  }

  // ---- Outfit / dress ----
  if (hot) outfit.push({ icon: '👕', or: 'ତାପମାତ୍ରା ଅଧିକ — ସକାଳ/ସନ୍ଧ୍ୟାରେ ବୁଲନ୍ତୁ, ମଧ୍ୟାହ୍ନ ଏଡ଼ାନ୍ତୁ।', en: 'Hot — go early/late, avoid midday.' });
  if (cold) outfit.push({ icon: '🧣', or: 'ତାପମାତ୍ରା କମ୍ — ଗରମ ଜାମା ଓ ସାଲ ରଖନ୍ତୁ।', en: 'Cold — warm jacket & scarf.' });
  if (bigSwing) outfit.push({ icon: '🧥', or: 'ଦିନରାତି ତାପମାତ୍ରା ଅନ୍ତର ଅଧିକ — ପିନ୍ଧି/ଖୋଲିବା ସହଜ ଜାମା ରଖନ୍ତୁ।', en: 'Big day-night temp swing — bring a removable layer.' });
  if (precip >= 60) outfit.push({ icon: '🧥', or: 'ବର୍ଷା ସମ୍ଭାବନା ଅଧିକ — ଜଳ-ପ୍ରତିରୋଧୀ ପୋଶାକ ଉତ୍ତମ।', en: 'Likely rain — waterproof clothing helps.' });
  if ((c.humidity ?? 0) >= 80 && hot) outfit.push({ icon: '💧', or: 'ଆର୍ଦ୍ରତା ଅଧିକ — ହଲ୍‌କା, ଶ୍ୱାସଯୋଗ୍ୟ ପୋଶାକ ପିନ୍ଧନ୍ତୁ।', en: 'Humid — wear light, breathable clothes.' });

  // ---- Activity / plan ----
  if (precip >= 60) activity.push({ icon: '☔', or: 'ବର୍ଷା ସମ୍ଭାବନା ଅଧିକ — ଛାଇଁ ଥିବା ସ୍ଥାନ ପସନ୍ଦ କରନ୍ତୁ; ପାହାଡ଼ ଚଢ଼ିବା ଓ ନଦୀ କୂଳ ଭ୍ରମଣ ପିଛକୁ ଟିକାନ୍ତୁ।', en: 'Rain likely — prefer covered spots; delay hill climb & riverside walks.' });
  if (LIGHT_RAIN.has(code)) activity.push({ icon: '🌦️', or: 'ହାଲୁକା ବର୍ଷା — ରାସ୍ତା ପିଚ୍ଛିଳ, ପାଦଚାରୀ ସାବଧାନ।', en: 'Light rain — wet paths, walk carefully.' });
  if (hot) activity.push({ icon: '🌳', or: 'ଖୋଲା ସ୍ଥାନରେ ସମୟ କମ୍ ରଖନ୍ତୁ; ଛାଇଁରେ ବିଶ୍ରାମ ନିଅନ୍ତୁ।', en: 'Limit open-area time; rest in shade.' });
  if (uv >= 5) activity.push({ icon: '🕶️', or: 'ଅତିବଂଶ ସବଳ — ସୂର୍ଯ୍ୟରୁ ରକ୍ଷା କରନ୍ତୁ।', en: 'Strong UV — protect from the sun.' });
  if (CLEAR.has(code)) activity.push({ icon: '🌅', or: 'ଆକାଶ ସ୍ୱଚ୍ଛ — ନିଶ୍ଚିତ ଦର୍ଶନ ସମୟ ଭିତରେ ଖୋଲା ସ୍ଥାନର ଯୋଜନା କରନ୍ତୁ।', en: 'Clear — plan outdoor time within confirmed visiting hours.' });
  if (CLOUDY.has(code)) activity.push({ icon: '📷', or: 'ମେଘ ଥିଲେ ମଧ୍ୟ UV ଓ ଗରମ ଯାଞ୍ଚ କରନ୍ତୁ।', en: 'Cloud cover does not guarantee low UV or comfortable temperatures.' });
  if (windLv >= 5 || gustLv >= 5) activity.push({ icon: '🚤', or: 'ବତାସ ଅଧିକ — ନିଜ ଚଢ଼ାଇ ଓ ଖୋଲା ସ୍ଥାନର ଯୋଜନା ପୁଣି ବିଚାର କରନ୍ତୁ।', en: 'Breezy — reconsider exposed hilltop plans.' });

  // ---- Items to carry ----
  if (precip >= 60 || LIGHT_RAIN.has(code)) items.push({ icon: '☂️', or: 'ଛତା / ରେନକୋଟ', en: 'Umbrella / raincoat' });
  if (HEAVY_RAIN.has(code)) items.push({ icon: '👟', or: 'ପିଚ୍ଛିଳ ରାସ୍ତା ପାଇଁ ଘିଷା ଜୁତା', en: 'Grippy shoes for wet paths' });
  if (uv >= 5) items.push({ icon: '🧴', or: 'ସୂର୍ୟ୍ୟତେଲ, ଚଶମା, ଟୋପି', en: 'Sunscreen, sunglasses, hat' });
  if (hot) items.push({ icon: '💧', or: 'ପର୍ୟାପ୍ତ ପାଣି ଓ ଗରମରୁ ରକ୍ଷା ସାମଗ୍ରୀ', en: 'Water & heat protection' });
  if (windLv >= 5 || gustLv >= 5) items.push({ icon: '🧢', or: 'ଟୋପି ଉଡ଼ିଯାଏ, ଢିଲା ପୋଶାକ ପିନ୍ଧିବେ ନାହିଁ', en: 'Hat may blow; avoid loose clothing' });

  return { risk, outfit, activity, items };
}

function transform(data) {
  const cur = data.current || {};
  const d = data.daily || {};
  const [or, en, icon] = wmo(cur.weather_code);
  const today = {
    tmax: d.temperature_2m_max?.[0],
    tmin: d.temperature_2m_min?.[0],
    precipProb: d.precipitation_probability_max?.[0],
    precipSum: d.precipitation_sum?.[0],
    uvMax: d.uv_index_max?.[0],
    gustsMax: d.wind_gusts_10m_max?.[0],
    windMax: d.wind_speed_10m_max?.[0],
  };
  const daily = (d.time || []).map((date, i) => {
    const [dor, den, dicon] = wmo(d.weather_code?.[i]);
    return {
      date,
      code: d.weather_code?.[i],
      tmax: d.temperature_2m_max?.[i],
      tmin: d.temperature_2m_min?.[i],
      precipProb: d.precipitation_probability_max?.[i],
      uvMax: d.uv_index_max?.[i],
      sunrise: d.sunrise?.[i],
      sunset: d.sunset?.[i],
      icon: dicon,
      textOr: dor,
      textEn: den,
    };
  });
  const current = {
    temp: cur.temperature_2m,
    feels: cur.apparent_temperature,
    humidity: cur.relative_humidity_2m,
    wind: cur.wind_speed_10m,
    windLevel: kmhToBeaufort(cur.wind_speed_10m),
    windDir: cur.wind_direction_10m,
    gusts: cur.wind_gusts_10m,
    gustLevel: kmhToBeaufort(cur.wind_gusts_10m),
    precipProb: d.precipitation_probability_max[0],
    uv: d.uv_index_max[0],
    isDay: cur.is_day,
    cloud: cur.cloud_cover,
    code: cur.weather_code,
    icon,
    textOr: or,
    textEn: en,
  };
  return {
    place: PLACE.name,
    updated: cur.time || null,
    current,
    today,
    daily,
    advice: buildAdvice(current, today),
  };
}

function validForecast(data) {
  const numeric = value => typeof value === 'number' && Number.isFinite(value);
  const current = ['temperature_2m','apparent_temperature','relative_humidity_2m','wind_speed_10m','wind_direction_10m','wind_gusts_10m','weather_code','is_day','cloud_cover'];
  const daily = ['weather_code','temperature_2m_max','temperature_2m_min','precipitation_probability_max','precipitation_sum','uv_index_max','wind_gusts_10m_max','wind_speed_10m_max'];
  const dates = data?.daily?.time;
  return current.every(key => numeric(data?.current?.[key]))
    && typeof data?.current?.time === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(data.current.time)
    && Array.isArray(dates) && dates.length === 7
    && dates.every(date => typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0,10) === date)
    && daily.every(key => Array.isArray(data.daily[key]) && data.daily[key].length === 7 && data.daily[key].every(numeric))
    && ['sunrise','sunset'].every(key => Array.isArray(data.daily[key]) && data.daily[key].length === 7 && data.daily[key].every(time => typeof time === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(time)));
}
const error = () => Response.json({error:'Weather temporarily unavailable'}, {status:502,headers:{'cache-control':'no-store'}});

async function handleWeather(cache) {
  const key = new Request('https://dhaulistupa.com/api/weather?format=2', { method: 'GET' });
  try {
    const hit = await cache.match(key);
    if (hit && Number(hit.headers.get('x-epoch') || 0) > Date.now() - CACHE_TTL * 1000) {
      const res = new Response(hit.body, hit);
      res.headers.set('x-cache', 'HIT');
      return res;
    }
  } catch (_) { /* ignore cache read errors */ }

  const upstream = await fetch(OPEN_METEO, { cf: { cacheTtl: UPSTREAM_TTL }, signal: AbortSignal.timeout(6000) });
  if (!upstream.ok) return error();
  const data = await upstream.json();
  if (!validForecast(data)) return error();
  const payload = transform(data);
  const body = JSON.stringify(payload);
  const res = new Response(body, {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': `public, max-age=${CACHE_TTL}`,
      'x-epoch': String(Date.now()),
      'access-control-allow-origin': '*',
    },
  });
  try { await cache.put(key, res.clone()); } catch (_) { /* best-effort */ }
  res.headers.set('x-cache', 'MISS');
  return res;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname === 'dhaulistupa.com' && url.protocol === 'http:') {url.protocol='https:';return Response.redirect(url.href,308);}
    const head=request.method==='HEAD';
    const finish=response=>head?new Response(null,{status:response.status,headers:response.headers}):response;
    if (url.pathname === '/api/weather') {
      if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
      try{return finish(await handleWeather(caches.default));}catch{return finish(error());}
    }
    const explicitError=/^\/404(?:\.html|\/)?$/.test(url.pathname);
    const response=explicitError?new Response(null,{status:404}):await env.ASSETS.fetch(request);
    if(response.status!==404)return finish(response);
    const page=await env.ASSETS.fetch(new Request(new URL('/404',url),{method:'GET'}));
    const headers=new Headers(page.headers);headers.delete('location');headers.set('x-robots-tag','noindex');headers.set('cache-control','no-store');
    return new Response(head?null:page.body,{status:404,headers});
  },
};
