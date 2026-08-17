import { genreMeta } from '../data/spots.js';
import { getState, setState } from '../state.js';
import { openModal, closeModal } from './modal.js';
import { recalcDayTimes } from '../timelineCalc.js';

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

const genreColorClass = {
  gourmet: 'bg-[#FCEFE1] text-[#9C5F14]',
  experience: 'bg-[#F1EAF6] text-[#6C4A88]',
  move: 'bg-[#E9EEF2] text-[#4A5D66]',
  cafe: 'bg-[#FCEFE1] text-[#9C5F14]',
  sightseeing: 'bg-[#EDF3EE] text-primary-dark',
  hotel: 'bg-[#E7ECF4] text-[#33506B]',
};

export function renderTimeline(container, dayNum) {
  const state = getState();
  const day = state.days[dayNum];
  const items = day.timeline;

  if (items.length === 0) {
    container.innerHTML = `
      <div class="rounded-md2 border border-dashed border-line bg-white p-4 text-center text-[12.5px] text-muted">
        まだ予定がありません。下の候補地から「+ 追加」してください。
      </div>`;
    return;
  }

  container.innerHTML = `
    <div class="timeline-track flex flex-col gap-3.5">
      ${items.map((item) => timelineItemHtml(item)).join('')}
    </div>`;

  container.querySelectorAll('[data-edit-id]').forEach((el) => {
    el.addEventListener('click', () => openEditModal(dayNum, el.dataset.editId));
  });
}

function timelineItemHtml(item) {
  const g = genreMeta[item.genre] ?? { label: item.genre, icon: '📍' };
  const colorClass = genreColorClass[item.genre] ?? 'bg-[#EDF3EE] text-primary-dark';

  return `
    <div class="t-item">
      <button data-edit-id="${item.id}" class="w-full rounded-md2 bg-white p-3 text-left shadow-[0_2px_10px_rgba(20,40,50,0.06)] active:scale-[0.99] transition">
        <div class="mb-1 flex items-center gap-2">
          <span class="font-black text-[13px] text-primary-dark tabular-nums">${escapeHtml(item.time)}</span>
          <span class="rounded-full px-2 py-0.5 text-[10px] font-bold ${colorClass}">${g.icon} ${g.label}</span>
          ${(item.lat == null || item.lng == null) ? '<span class="text-[10px] text-muted" title="位置情報未設定のため移動時間の自動計算対象外です">📍未設定</span>' : ''}
        </div>
        <div class="mb-0.5 text-[14.5px] font-bold text-ink">${escapeHtml(item.name)}</div>
        <div class="flex gap-2.5 text-[11px] text-muted">
          <span>所要 ${escapeHtml(item.duration)}</span>
        </div>
      </button>
    </div>`;
}

export function renderAutoCalcControls(container, dayNum) {
  container.innerHTML = `
    <div class="mb-2.5 flex items-center gap-2">
      <button id="recalc-btn" class="flex-1 rounded-full border border-primary/40 bg-white py-2 text-[12px] font-bold text-primary-dark">
        ⏱ 所要時間・移動時間から時刻を自動計算
      </button>
    </div>
    <div id="recalc-status" class="mb-1 min-h-[14px] text-[10.5px] text-muted"></div>
  `;

  container.querySelector('#recalc-btn').addEventListener('click', async () => {
    // 計算完了時に呼ばれる setState() がこのコンテナを再描画し
    // ボタン/ステータス要素を作り直すため、待機後は都度 container から取り直す。
    const runningBtn = container.querySelector('#recalc-btn');
    runningBtn.disabled = true;
    runningBtn.textContent = '計算中…';
    container.querySelector('#recalc-status').textContent = '';

    const result = await recalcDayTimes(dayNum);

    const freshBtn = container.querySelector('#recalc-btn');
    const freshStatus = container.querySelector('#recalc-status');
    if (!freshBtn || !freshStatus) return; // 別の日に切り替えられている等、既に表示対象外
    freshBtn.disabled = false;
    freshBtn.textContent = '⏱ 所要時間・移動時間から時刻を自動計算';

    if (!result.ok) {
      if (result.reason === 'empty') {
        freshStatus.textContent = '予定が1件もありません。';
      } else if (result.reason === 'invalid-anchor') {
        freshStatus.textContent = '最初の予定の時刻が「09:00」形式で入力されていないため計算できません。先頭の予定の時刻を編集してください。';
      }
      return;
    }

    const notes = [];
    notes.push(result.mode === 'car' ? '2日目はレンタカーの実走行時間(Web計算)を使用しました。' : '公共交通機関の移動時間は概算(直線距離ベース)です。');
    if (result.fallbackCount > 0) notes.push(`${result.fallbackCount}区間はネット接続の問題等により概算値で計算しました。`);
    if (result.missingLocationCount > 0) notes.push(`${result.missingLocationCount}区間は位置情報未設定のため移動時間を0分としました。`);
    freshStatus.textContent = notes.join(' ');
  });
}

function openEditModal(dayNum, itemId) {
  const state = getState();
  const item = state.days[dayNum].timeline.find((i) => i.id === itemId);
  if (!item) return;

  const genreOptions = Object.entries(genreMeta)
    .map(([key, g]) => `<option value="${key}" ${item.genre === key ? 'selected' : ''}>${g.icon} ${g.label}</option>`)
    .join('');

  openModal(`
    <div class="mb-4 flex items-center justify-between">
      <h3 class="font-serif text-[16px] font-bold text-ink">予定を編集</h3>
      <button id="modal-close" class="text-[13px] text-muted">閉じる</button>
    </div>
    <form id="edit-form" class="flex flex-col gap-3">
      <label class="text-[12px] font-bold text-muted">時刻
        <input name="time" type="text" value="${escapeHtml(item.time)}" placeholder="09:00" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
      </label>
      <label class="text-[12px] font-bold text-muted">スポット名
        <input name="name" type="text" value="${escapeHtml(item.name)}" required class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
      </label>
      <label class="text-[12px] font-bold text-muted">ジャンル
        <select name="genre" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]">${genreOptions}</select>
      </label>
      <label class="text-[12px] font-bold text-muted">所要時間の目安
        <input name="duration" type="text" value="${escapeHtml(item.duration)}" placeholder="30分" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
      </label>
      <label class="text-[12px] font-bold text-muted">住所(任意・地図/移動時間計算に使用)
        <input name="address" type="text" value="${escapeHtml(item.address ?? '')}" placeholder="例)札幌市〇〇区..." class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
      </label>
      <div class="flex gap-2">
        <label class="flex-1 text-[12px] font-bold text-muted">緯度(lat)
          <input name="lat" type="number" step="any" value="${item.lat ?? ''}" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
        </label>
        <label class="flex-1 text-[12px] font-bold text-muted">経度(lng)
          <input name="lng" type="number" step="any" value="${item.lng ?? ''}" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
        </label>
      </div>
      <p class="text-[10.5px] text-muted">緯度・経度を設定すると、地図表示と「時刻の自動計算」機能の移動時間計算に反映されます。</p>
      ${item.genre === 'hotel' ? '<p class="text-[10.5px] text-[#9C5F14]">🏨 宿泊予定は削除できません。ホテル名・住所・時刻は編集できます。</p>' : ''}
      <div class="mt-2 flex gap-2">
        ${item.genre === 'hotel' ? '' : '<button type="button" id="delete-btn" class="flex-1 rounded-full border border-line py-2.5 text-[13px] font-bold text-[#B4463E]">削除</button>'}
        <button type="submit" class="flex-1 rounded-full bg-primary py-2.5 text-[13px] font-bold text-white">保存</button>
      </div>
    </form>
  `, {
    onMount: (panel) => {
      panel.querySelector('#modal-close').addEventListener('click', closeModal);
      panel.querySelector('#delete-btn')?.addEventListener('click', () => {
        setState((s) => {
          s.days[dayNum].timeline = s.days[dayNum].timeline.filter((i) => i.id !== itemId);
        });
        closeModal();
      });
      panel.querySelector('#edit-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const lat = fd.get('lat') !== '' ? Number(fd.get('lat')) : null;
        const lng = fd.get('lng') !== '' ? Number(fd.get('lng')) : null;
        setState((s) => {
          const target = s.days[dayNum].timeline.find((i) => i.id === itemId);
          target.time = fd.get('time').trim() || target.time;
          target.name = fd.get('name').trim() || target.name;
          target.genre = fd.get('genre');
          target.duration = fd.get('duration').trim() || '-';
          target.address = fd.get('address').trim();
          target.lat = Number.isFinite(lat) ? lat : null;
          target.lng = Number.isFinite(lng) ? lng : null;
        });
        closeModal();
      });
    },
  });
}
