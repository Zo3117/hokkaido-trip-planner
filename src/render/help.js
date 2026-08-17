import { openModal, closeModal } from './modal.js';

const HELP_SEEN_KEY = 'hokkaido-trip-planner:help-seen';

const helpContentHtml = `
  <div class="mb-4 flex items-center justify-between">
    <h3 class="font-serif text-[16px] font-bold text-ink">このアプリの使い方</h3>
    <button id="modal-close" class="text-[13px] text-muted">閉じる</button>
  </div>
  <div class="flex flex-col gap-3.5 text-[13px] leading-relaxed text-ink">
    <div>
      <p class="mb-1 font-bold">① 日ごとのタブ</p>
      <p class="text-muted">上部の「1日目/2日目/3日目」タブで日を切り替えられます。それぞれ独立したタイムラインです。</p>
    </div>
    <div>
      <p class="mb-1 font-bold">② タイムラインと候補地</p>
      <p class="text-muted">画面下の「候補地から追加」で「+追加」を押すと、その日のタイムライン末尾(ホテルの手前)に予定が入ります。候補地をタップすると詳細(住所・料金・公式サイトなど)を確認できます。</p>
    </div>
    <div>
      <p class="mb-1 font-bold">③ 予定の編集・削除</p>
      <p class="text-muted">タイムラインの予定をタップすると、時刻・名前・ジャンル・所要時間・住所・位置情報を編集できます。🏨宿泊(ホテル)の予定は誤って消えないよう削除できません。</p>
    </div>
    <div>
      <p class="mb-1 font-bold">④ 時刻の自動計算</p>
      <p class="text-muted">「⏱ 所要時間・移動時間から時刻を自動計算」を押すと、先頭の予定の時刻を起点に、以降の時刻を所要時間+移動時間から自動で計算します。2日目(レンタカー)は実際の走行時間をWebから取得し、それ以外は概算です。</p>
    </div>
    <div>
      <p class="mb-1 font-bold">⑤ 自分で候補地を追加</p>
      <p class="text-muted">候補地一覧の「＋自分で追加」から、リストにないスポットを自分で登録できます。</p>
    </div>
    <div>
      <p class="mb-1 font-bold">⑥ 地図・交通費タブ</p>
      <p class="text-muted">下部タブで地図(ピンとルート表示)や交通費(ガソリン代の自動計算・高速代の手入力)を確認できます。</p>
    </div>
    <div>
      <p class="mb-1 font-bold">⑦ データの保存</p>
      <p class="text-muted">入力内容はこの端末のブラウザに自動保存されます。閉じて再度開いても続きから作業できます(他の端末とは同期されません)。</p>
    </div>
  </div>
  <button id="help-close-btn" class="mt-5 w-full rounded-full bg-primary py-2.5 text-[13px] font-bold text-white">わかった</button>
`;

export function openHelpModal() {
  openModal(helpContentHtml, {
    onMount: (panel) => {
      panel.querySelector('#modal-close').addEventListener('click', closeModal);
      panel.querySelector('#help-close-btn').addEventListener('click', closeModal);
    },
  });
}

export function showHelpOnFirstVisit() {
  try {
    if (localStorage.getItem(HELP_SEEN_KEY)) return;
    localStorage.setItem(HELP_SEEN_KEY, '1');
  } catch (e) {
    // localStorageが使えない環境ではスキップ
    return;
  }
  openHelpModal();
}
