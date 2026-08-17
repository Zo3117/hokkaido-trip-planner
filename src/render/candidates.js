import { spotsByArea, genreMeta } from '../data/spots.js';
import { dayAreaKey } from '../data/dayArea.js';
import { getState, setState, uid } from '../state.js';
import { openModal, closeModal } from './modal.js';

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function renderCandidates(container, dayNum) {
  const state = getState();
  const areaKey = dayAreaKey[dayNum];
  const staticSpots = spotsByArea(areaKey);
  const customSpots = state.customSpots.filter((s) => s.area === areaKey);
  const all = [...staticSpots, ...customSpots];

  container.innerHTML = `
    ${all.map((spot) => candidateCardHtml(spot)).join('')}
    <div class="flex-none">
      <button id="add-custom-spot" class="flex h-full w-[100px] flex-col items-center justify-center gap-1 rounded-md2 border border-dashed border-line bg-white/60 text-[11px] font-bold text-muted">
        <span class="text-[20px]">＋</span>自分で追加
      </button>
    </div>
  `;

  container.querySelectorAll('[data-add-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const spot = all.find((s) => s.id === btn.dataset.addId);
      addSpotToTimeline(dayNum, spot);
      btn.textContent = '追加済み';
      btn.disabled = true;
      btn.classList.add('opacity-60');
    });
  });

  container.querySelectorAll('[data-detail-id]').forEach((el) => {
    el.addEventListener('click', () => {
      const spot = all.find((s) => s.id === el.dataset.detailId);
      openDetailModal(dayNum, spot);
    });
  });

  const addBtn = container.querySelector('#add-custom-spot');
  if (addBtn) addBtn.addEventListener('click', () => openCustomSpotModal(dayNum));
}

function candidateCardHtml(spot) {
  const g = genreMeta[spot.genre] ?? { label: spot.genre, icon: '📍' };
  return `
    <div class="flex-none w-[128px] rounded-md2 border border-line bg-white p-2.5 shadow-[0_2px_8px_rgba(20,40,50,0.05)]">
      <button data-detail-id="${spot.id}" class="block w-full text-left">
        <div class="mb-2 flex h-[58px] w-full items-center justify-center rounded-[10px] text-[24px]" style="background:linear-gradient(135deg,#EAF2EE,#F4F0F7)">${g.icon}</div>
        <div class="mb-1 text-[12px] font-bold leading-tight text-ink">${escapeHtml(spot.name)}</div>
        <div class="mb-2 flex justify-between text-[9.5px] text-muted"><span>${g.label}</span><span>${escapeHtml(spot.duration)}</span></div>
      </button>
      <button data-add-id="${spot.id}" class="w-full rounded-full bg-primary py-1.5 text-[11px] font-bold text-white">+ 追加</button>
    </div>`;
}

function addSpotToTimeline(dayNum, spot) {
  setState((s) => {
    const timeline = s.days[dayNum].timeline;
    const newItem = {
      id: uid('t'),
      time: '--:--',
      name: spot.name,
      genre: spot.genre,
      duration: spot.duration,
      lat: spot.lat ?? null,
      lng: spot.lng ?? null,
      address: spot.address ?? '',
    };
    // 末尾が「宿泊」予定(デフォルトのホテル等)の場合は、その直前に挿入して
    // ホテルが常にその日の最後の予定として残るようにする。
    const lastItem = timeline[timeline.length - 1];
    const insertIndex = lastItem && lastItem.genre === 'hotel' ? timeline.length - 1 : timeline.length;
    timeline.splice(insertIndex, 0, newItem);
  });
}

function openDetailModal(dayNum, spot) {
  const g = genreMeta[spot.genre] ?? { label: spot.genre, icon: '📍' };
  openModal(`
    <div class="mb-3 flex items-center justify-between">
      <h3 class="font-serif text-[16px] font-bold text-ink">${escapeHtml(spot.name)}</h3>
      <button id="modal-close" class="text-[13px] text-muted">閉じる</button>
    </div>
    <div class="mb-3 flex h-[100px] w-full items-center justify-center rounded-md2 text-[40px]" style="background:linear-gradient(135deg,#EAF2EE,#F4F0F7)">${g.icon}</div>
    <div class="mb-3 flex flex-wrap gap-2 text-[11px]">
      <span class="rounded-full bg-[#EDF3EE] px-2.5 py-1 font-bold text-primary-dark">${g.icon} ${g.label}</span>
      <span class="rounded-full bg-[#E9EEF2] px-2.5 py-1 font-bold text-[#4A5D66]">所要 ${escapeHtml(spot.duration)}</span>
      <span class="rounded-full bg-[#FCEFE1] px-2.5 py-1 font-bold text-[#9C5F14]">${escapeHtml(spot.price || '-')}</span>
    </div>
    ${spot.description ? `<p class="mb-3 text-[12.5px] leading-relaxed text-ink">${escapeHtml(spot.description)}</p>` : ''}
    ${spot.address ? `<p class="mb-3 text-[11.5px] text-muted">📍 ${escapeHtml(spot.address)}</p>` : ''}
    ${spot.url ? `<a href="${escapeHtml(spot.url)}" target="_blank" rel="noopener noreferrer" class="mb-3 block text-[12px] font-bold text-primary underline">公式サイトを見る ↗</a>` : ''}
    <button id="detail-add-btn" class="mt-1 w-full rounded-full bg-primary py-2.5 text-[13px] font-bold text-white">この日のタイムラインに追加</button>
  `, {
    onMount: (panel) => {
      panel.querySelector('#modal-close').addEventListener('click', closeModal);
      panel.querySelector('#detail-add-btn').addEventListener('click', () => {
        addSpotToTimeline(dayNum, spot);
        closeModal();
      });
    },
  });
}

function openCustomSpotModal(dayNum) {
  const areaKey = dayAreaKey[dayNum];
  const genreOptions = Object.entries(genreMeta)
    .map(([key, g]) => `<option value="${key}">${g.icon} ${g.label}</option>`)
    .join('');

  openModal(`
    <div class="mb-4 flex items-center justify-between">
      <h3 class="font-serif text-[16px] font-bold text-ink">候補地を自分で追加</h3>
      <button id="modal-close" class="text-[13px] text-muted">閉じる</button>
    </div>
    <form id="custom-form" class="flex flex-col gap-3">
      <label class="text-[12px] font-bold text-muted">スポット名 *
        <input name="name" type="text" required class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
      </label>
      <label class="text-[12px] font-bold text-muted">ジャンル
        <select name="genre" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]">${genreOptions}</select>
      </label>
      <label class="text-[12px] font-bold text-muted">所要時間の目安
        <input name="duration" type="text" placeholder="30分" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
      </label>
      <label class="text-[12px] font-bold text-muted">住所
        <input name="address" type="text" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
      </label>
      <div class="flex gap-2">
        <label class="flex-1 text-[12px] font-bold text-muted">緯度(lat)
          <input name="lat" type="number" step="any" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
        </label>
        <label class="flex-1 text-[12px] font-bold text-muted">経度(lng)
          <input name="lng" type="number" step="any" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
        </label>
      </div>
      <label class="text-[12px] font-bold text-muted">料金の目安
        <input name="price" type="text" placeholder="無料 / 500円" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
      </label>
      <label class="text-[12px] font-bold text-muted">概要
        <textarea name="description" rows="2" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]"></textarea>
      </label>
      <label class="text-[12px] font-bold text-muted">公式サイト等のURL
        <input name="url" type="url" placeholder="https://" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
      </label>
      <button type="submit" class="mt-1 w-full rounded-full bg-primary py-2.5 text-[13px] font-bold text-white">候補地に追加する</button>
    </form>
  `, {
    onMount: (panel) => {
      panel.querySelector('#modal-close').addEventListener('click', closeModal);
      panel.querySelector('#custom-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const lat = fd.get('lat') ? Number(fd.get('lat')) : null;
        const lng = fd.get('lng') ? Number(fd.get('lng')) : null;
        setState((s) => {
          s.customSpots.push({
            id: uid('custom'),
            area: areaKey,
            name: fd.get('name').trim(),
            genre: fd.get('genre'),
            duration: fd.get('duration').trim() || '-',
            address: fd.get('address').trim(),
            lat, lng,
            price: fd.get('price').trim() || '-',
            description: fd.get('description').trim(),
            url: fd.get('url').trim(),
          });
        });
        closeModal();
      });
    },
  });
}
