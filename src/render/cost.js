import { getState, setState } from '../state.js';

export function renderCost(container) {
  const state = getState();
  const c = state.transportCost;
  const gasCost = Math.round((c.distanceKm / c.fuelEfficiencyKmPerL) * c.fuelPricePerL);
  const total = gasCost + Number(c.tollFee || 0);

  container.innerHTML = `
    <div class="section-label mb-2.5 mt-0.5 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-muted">
      <span class="h-[5px] w-[5px] rounded-full bg-accent"></span>交通費(レンタカー移動)
    </div>

    <div class="rounded-md2 bg-white p-4 shadow-[0_2px_10px_rgba(20,40,50,0.06)]">
      <p class="mb-3 text-[11.5px] text-muted">ガソリン代は距離・燃費・単価から自動計算します。高速代は調べた金額を手入力してください。</p>

      <label class="mb-2.5 block text-[12px] font-bold text-muted">移動距離の目安 (km)
        <input id="cost-distance" type="number" min="0" value="${c.distanceKm}" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
      </label>
      <label class="mb-2.5 block text-[12px] font-bold text-muted">燃費 (km/L)
        <input id="cost-efficiency" type="number" min="1" step="0.1" value="${c.fuelEfficiencyKmPerL}" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
      </label>
      <label class="mb-2.5 block text-[12px] font-bold text-muted">ガソリン単価 (円/L)
        <input id="cost-price" type="number" min="0" value="${c.fuelPricePerL}" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
      </label>
      <label class="mb-3 block text-[12px] font-bold text-muted">高速道路料金 (円・手入力)
        <input id="cost-toll" type="number" min="0" value="${c.tollFee}" class="mt-1 w-full rounded-[10px] border border-line px-3 py-2 text-[14px]" />
      </label>

      <div class="rounded-[10px] bg-[#EDF3EE] p-3">
        <div class="flex justify-between text-[12.5px] text-ink"><span>ガソリン代(自動計算)</span><span class="font-bold tabular-nums">${gasCost.toLocaleString()} 円</span></div>
        <div class="flex justify-between text-[12.5px] text-ink"><span>高速代(手入力)</span><span class="font-bold tabular-nums">${Number(c.tollFee || 0).toLocaleString()} 円</span></div>
        <div class="mt-1.5 flex justify-between border-t border-line pt-1.5 text-[14px] font-black text-primary-dark"><span>合計</span><span class="tabular-nums">${total.toLocaleString()} 円</span></div>
        <div class="mt-1 text-right text-[10.5px] text-muted">1人あたり約 ${Math.round(total / (state.members || 8)).toLocaleString()} 円(${state.members || 8}名想定)</div>
      </div>
    </div>
  `;

  const bind = (id, key, isFloat) => {
    container.querySelector(id).addEventListener('change', (e) => {
      const v = isFloat ? parseFloat(e.target.value) : parseInt(e.target.value, 10);
      setState((s) => {
        s.transportCost[key] = Number.isFinite(v) ? v : 0;
      });
      renderCost(container);
    });
  };
  bind('#cost-distance', 'distanceKm', false);
  bind('#cost-efficiency', 'fuelEfficiencyKmPerL', true);
  bind('#cost-price', 'fuelPricePerL', false);
  bind('#cost-toll', 'tollFee', false);
}
