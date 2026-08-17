import { getState, setState } from './state.js';
import { dayTravelMode } from './data/dayArea.js';
import {
  parseDurationMinutes,
  parseTimeToMinutes,
  formatMinutesToTime,
  estimateTransitMinutes,
  estimateDrivingMinutes,
} from './travel.js';

// 先頭の予定の時刻を起点に、各予定の所要時間と、予定間の移動時間
// (1日目/3日目: 公共交通機関の概算、2日目: レンタカーのWeb計算)を
// 積算して以降の予定の時刻を自動更新する。
export async function recalcDayTimes(dayNum) {
  const state = getState();
  const timeline = state.days[dayNum].timeline;
  if (timeline.length === 0) return { ok: false, reason: 'empty' };

  const anchorMinutes = parseTimeToMinutes(timeline[0].time);
  if (anchorMinutes == null) return { ok: false, reason: 'invalid-anchor' };

  const mode = dayTravelMode[dayNum] ?? 'transit';
  const newTimes = [timeline[0].time];
  let cursor = anchorMinutes + parseDurationMinutes(timeline[0].duration);
  let missingLocationCount = 0;
  let fallbackCount = 0;

  for (let i = 1; i < timeline.length; i++) {
    const prev = timeline[i - 1];
    const curr = timeline[i];
    let travelMin = 0;

    if (prev.lat != null && prev.lng != null && curr.lat != null && curr.lng != null) {
      if (mode === 'car') {
        const { minutes, source } = await estimateDrivingMinutes(prev, curr);
        travelMin = minutes;
        if (source === 'fallback') fallbackCount++;
      } else {
        travelMin = estimateTransitMinutes(prev, curr);
      }
    } else {
      missingLocationCount++;
    }

    cursor += travelMin;
    newTimes.push(formatMinutesToTime(cursor));
    cursor += parseDurationMinutes(curr.duration);
  }

  setState((s) => {
    s.days[dayNum].timeline.forEach((item, idx) => {
      item.time = newTimes[idx];
    });
  });

  return { ok: true, mode, missingLocationCount, fallbackCount };
}
