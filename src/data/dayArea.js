// タブの日番号 → 候補地データのエリアキー への対応
export const dayAreaKey = {
  1: 'sapporo',
  2: 'otaru',
  3: 'airport',
};

// タブの日番号 → 移動手段(時刻自動計算に使用)
// 1日目: 公共交通機関(概算) / 2日目: レンタカー(Web計算) / 3日目: 概算
export const dayTravelMode = {
  1: 'transit',
  2: 'car',
  3: 'transit',
};
