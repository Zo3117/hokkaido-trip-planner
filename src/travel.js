// 2地点間の移動時間を概算・計算するためのユーティリティ。
// 公共交通機関の正確な経路探索は無料・APIキー不要のサービスが存在しないため、
// 直線距離ベースの概算値を使用する。レンタカー(自動車)移動は
// OSRMの無料デモサーバー(APIキー不要)で実際の走行時間を取得し、
// 失敗時は概算値にフォールバックする。

const AVG_TRANSIT_SPEED_KMH = 15; // 徒歩+待ち時間込みの公共交通機関の平均速度(概算)
const TRANSIT_OVERHEAD_MIN = 5; // 乗換・待ち時間などのオーバーヘッド(概算)
const AVG_CAR_SPEED_KMH = 35; // OSRM取得に失敗した場合のフォールバック用平均速度(概算)
const OSRM_TIMEOUT_MS = 6000;

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

export function haversineKm(a, b) {
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(Math.min(1, h)));
}

export function estimateTransitMinutes(a, b) {
  const km = haversineKm(a, b);
  return Math.max(1, Math.round(TRANSIT_OVERHEAD_MIN + (km / AVG_TRANSIT_SPEED_KMH) * 60));
}

function estimateCarMinutesFallback(a, b) {
  const km = haversineKm(a, b);
  return Math.max(5, Math.round((km / AVG_CAR_SPEED_KMH) * 60));
}

async function fetchDrivingMinutes(a, b) {
  const url = `https://router.project-osrm.org/route/v1/driving/${a.lng},${a.lat};${b.lng},${b.lat}?overview=false`;
  const res = await fetch(url, { signal: AbortSignal.timeout(OSRM_TIMEOUT_MS) });
  if (!res.ok) throw new Error(`OSRM request failed: ${res.status}`);
  const data = await res.json();
  const seconds = data?.routes?.[0]?.duration;
  if (typeof seconds !== 'number') throw new Error('OSRM response missing duration');
  return Math.max(1, Math.round(seconds / 60));
}

// レンタカー移動時間: OSRM(無料・APIキー不要)で実走行時間を取得し、
// 失敗した場合は直線距離ベースの概算にフォールバックする。
export async function estimateDrivingMinutes(a, b) {
  try {
    return { minutes: await fetchDrivingMinutes(a, b), source: 'osrm' };
  } catch (e) {
    return { minutes: estimateCarMinutesFallback(a, b), source: 'fallback' };
  }
}

export function parseDurationMinutes(durationStr) {
  if (!durationStr) return 0;
  const str = String(durationStr);
  const hourMatch = str.match(/([0-9]+(?:\.[0-9]+)?)\s*時間/);
  const minMatch = str.match(/([0-9]+(?:\.[0-9]+)?)\s*分/);
  let total = 0;
  if (hourMatch) total += parseFloat(hourMatch[1]) * 60;
  if (minMatch) total += parseFloat(minMatch[1]);
  return Math.round(total);
}

export function parseTimeToMinutes(timeStr) {
  const m = String(timeStr ?? '').trim().match(/^([0-9]{1,2}):([0-9]{2})$/);
  if (!m) return null;
  return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
}

export function formatMinutesToTime(totalMinutes) {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
