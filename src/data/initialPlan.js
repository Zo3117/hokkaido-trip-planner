// 初回アクセス時の初期プラン(前提条件に基づく最低限の固定予定のみ)
export const tripInfo = {
  title: '北海道旅行にどうぞ',
  dateRange: '2026/8/28(金) - 8/30(日)',
  members: 8,
};

export function createInitialState() {
  return {
    version: 1,
    currentDay: 1,
    members: tripInfo.members,
    days: {
      1: {
        label: '1日目',
        area: '札幌',
        date: '2026-08-28',
        timeline: [
          { id: 't1-1', time: '09:00', name: '札幌駅 集合', genre: 'move', duration: '-', lat: 43.0685, lng: 141.3508, address: '' },
          { id: 't1-hotel', time: '21:00', name: 'ホテル 到着(仮・宿泊先未定)', genre: 'hotel', duration: '-', lat: null, lng: null, address: '' },
        ],
      },
      2: {
        label: '2日目',
        area: '小樽',
        date: '2026-08-29',
        timeline: [
          { id: 't2-1', time: '08:00', name: 'レンタカーで小樽へ移動(有料道路 札樽自動車道 経由)', genre: 'move', duration: '45分', lat: 43.1908, lng: 140.9944, address: '小樽市稲穂2丁目(小樽駅)' },
          { id: 't2-hotel', time: '20:00', name: 'ホテル 到着(仮・宿泊先未定)', genre: 'hotel', duration: '-', lat: null, lng: null, address: '' },
        ],
      },
      3: {
        label: '3日目',
        area: '帰路',
        date: '2026-08-30',
        timeline: [
          { id: 't3-1', time: 'AM', name: '自由行動', genre: 'move', duration: '-', lat: null, lng: null, address: '' },
          { id: 't3-2', time: '16:30', name: '新千歳空港 出発', genre: 'move', duration: '-', lat: 42.7752, lng: 141.6923, address: '' },
        ],
      },
    },
    customSpots: [],
    transportCost: {
      distanceKm: 38,
      fuelEfficiencyKmPerL: 15,
      fuelPricePerL: 175,
      tollFee: 0,
    },
  };
}
