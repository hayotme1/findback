const CATEGORY_ICONS = {
  electronics: '📱', documents: '📄', keys: '🔑', bags: '🎒',
  clothing: '👕', accessories: '⌚', books: '📚', other: '📦',
};

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('filters');
  const grid = document.getElementById('grid');
  const empty = document.getElementById('empty');
  const pager = document.getElementById('pager');
  const pageInfo = document.getElementById('pageInfo');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const count = document.getElementById('resultCount');
  const chips = document.getElementById('categoryChips');
  const typeToggle = document.getElementById('typeToggle');
  const f = form.elements;

  // Kategoriya tugmalari (chip)
  chips.innerHTML = [['', '✨', t('filter.all')], ...CATEGORIES.map((c) => [c, CATEGORY_ICONS[c], t(`cat.${c}`)])]
    .map(([value, icon, label]) => `<button type="button" class="chip-btn" data-cat="${value}"><span aria-hidden="true">${icon}</span>${escapeHtml(label)}</button>`)
    .join('');

  // URL'dagi filtrlarni formaga yozamiz (sahifa yangilansa ham saqlanadi)
  const params = new URLSearchParams(location.search);
  for (const name of ['q', 'type', 'category', 'status']) if (params.has(name)) f[name].value = params.get(name);
  let page = Math.max(1, parseInt(params.get('page'), 10) || 1);

  function syncToggles() {
    typeToggle.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === f.type.value)));
    chips.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === f.category.value)));
  }

  let requestNo = 0;
  async function load() {
    syncToggles();
    const query = new URLSearchParams();
    for (const name of ['q', 'type', 'category', 'status']) {
      const v = f[name].value.trim();
      if (v && !(name === 'status' && v === 'active')) query.set(name, v);
    }
    if (page > 1) query.set('page', page);
    history.replaceState(null, '', query.toString() ? `?${query}` : location.pathname);
    if (f.status.value) query.set('status', f.status.value);

    const my = ++requestNo;
    grid.classList.add('loading');
    try {
      const data = await api(`/items?${query}`);
      if (my !== requestNo) return; // eskirgan javobni e'tiborsiz qoldiramiz
      grid.innerHTML = data.items.map(itemCard).join('');
      empty.hidden = data.items.length > 0;
      count.textContent = data.total ? t('list.count', { n: data.total }) : '';
      pager.hidden = data.pages <= 1;
      pageInfo.textContent = t('list.page', { page: data.page, pages: data.pages });
      prevBtn.disabled = data.page <= 1;
      nextBtn.disabled = data.page >= data.pages;
    } catch (err) {
      if (my !== requestNo) return;
      grid.innerHTML = `<p class="alert alert-error">${escapeHtml(errorText(err))}</p>`;
    } finally {
      if (my === requestNo) grid.classList.remove('loading');
    }
  }

  // Jonli qidiruv: yozish to'xtagandan 300 ms keyin qidiradi
  let debounce;
  f.q.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => { page = 1; load(); }, 300);
  });
  form.addEventListener('submit', (e) => { e.preventDefault(); clearTimeout(debounce); page = 1; load(); });
  f.status.addEventListener('change', () => { page = 1; load(); });
  typeToggle.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    f.type.value = b.dataset.type;
    page = 1; load();
  });
  chips.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    f.category.value = b.dataset.cat;
    page = 1; load();
  });
  const scrollUp = () => window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  prevBtn.addEventListener('click', () => { page--; load(); scrollUp(); });
  nextBtn.addEventListener('click', () => { page++; load(); scrollUp(); });

  api('/items/stats').then((s) => {
    countUp(document.getElementById('statLost'), s.lost);
    countUp(document.getElementById('statFound'), s.found);
    countUp(document.getElementById('statResolved'), s.resolved);
  }).catch(() => {});

  load();
});
