let overlayEl = null;

function ensureOverlay() {
  if (overlayEl) return overlayEl;
  overlayEl = document.createElement('div');
  overlayEl.className =
    'fixed inset-0 z-50 hidden items-end justify-center bg-black/40 backdrop-blur-[1px]';
  overlayEl.addEventListener('click', (e) => {
    if (e.target === overlayEl) closeModal();
  });
  document.body.appendChild(overlayEl);
  return overlayEl;
}

export function openModal(innerHtml, { onMount } = {}) {
  const overlay = ensureOverlay();
  overlay.innerHTML = `
    <div class="w-full max-w-[480px] max-h-[85vh] overflow-y-auto rounded-t-[26px] bg-white p-5 pb-7 shadow-2xl animate-[slideup_.2s_ease-out]">
      ${innerHtml}
    </div>
  `;
  overlay.classList.remove('hidden');
  overlay.classList.add('flex');
  const panel = overlay.firstElementChild;
  if (onMount) onMount(panel);
}

export function closeModal() {
  if (!overlayEl) return;
  overlayEl.classList.add('hidden');
  overlayEl.classList.remove('flex');
  overlayEl.innerHTML = '';
}
