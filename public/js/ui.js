// Umumiy UI: navbar, footer, kartochkalar va yordamchi funksiyalar

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.slice(0, 10).split('-');
  return `${d}.${m}.${y}`;
}

function qs(name) {
  return new URLSearchParams(location.search).get(name);
}

const ICONS = {
  location: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
  image: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/></svg>',
};

function renderHeader() {
  const user = Auth.user;
  const lang = getLang();
  const here = location.pathname.replace(/\/$/, '/index.html');
  const link = (href, key) =>
    `<a href="${href}" class="${here.endsWith(href) ? 'active' : ''}">${escapeHtml(t(key))}</a>`;

  const authLinks = Auth.loggedIn
    ? `<a href="/messages.html" class="${here.endsWith('/messages.html') ? 'active' : ''}">${escapeHtml(t('nav.messages'))}<span class="nav-badge" id="unreadBadge" hidden></span></a>
       ${user && user.role === 'admin' ? link('/admin.html', 'nav.admin') : ''}
       ${link('/profile.html', 'nav.profile')}
       <button type="button" class="linklike" id="logoutBtn">${escapeHtml(t('nav.logout'))}</button>`
    : `${link('/login.html', 'nav.login')}
       <a href="/register.html" class="btn btn-sm">${escapeHtml(t('nav.register'))}</a>`;

  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <div class="container header-inner">
      <a href="/" class="logo"><span class="logo-mark">F</span>FindBack</a>
      <button type="button" class="menu-toggle" aria-label="Menu" aria-expanded="false">☰</button>
      <nav class="nav">
        ${link('/index.html', 'nav.home')}
        ${link('/new.html', 'nav.post')}
        ${authLinks}
        <div class="lang-switch" role="group" aria-label="Language">
          <button type="button" data-lang="uz" class="${lang === 'uz' ? 'on' : ''}">UZ</button>
          <button type="button" data-lang="en" class="${lang === 'en' ? 'on' : ''}">EN</button>
        </div>
      </nav>
    </div>`;
  document.body.prepend(header);

  header.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  const logout = header.querySelector('#logoutBtn');
  if (logout) logout.addEventListener('click', () => { Auth.clear(); flash(t('toast.loggedOut')); location.href = '/'; });
  const toggle = header.querySelector('.menu-toggle');
  toggle.addEventListener('click', () => {
    const open = header.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  if (user) header.querySelector('.nav').title = user.full_name;
  if (Auth.loggedIn) refreshSession(header);
}

// Foydalanuvchi ma'lumotlarini (masalan, admin roli) yangilaydi va o'qilmagan xabarlarni ko'rsatadi
async function refreshSession(header) {
  try {
    const { user } = await api('/auth/me');
    const before = Auth.user;
    Auth.save(Auth.token, user);
    if (!before || before.role !== user.role) { header.remove(); document.querySelector('.site-footer')?.remove(); renderHeader(); renderFooter(); return; }
  } catch { return; }
  updateUnreadBadge();
}

async function updateUnreadBadge() {
  const badge = document.getElementById('unreadBadge');
  if (!badge) return;
  try {
    const { unread } = await api('/messages/unread');
    badge.textContent = unread > 99 ? '99+' : unread;
    badge.hidden = unread === 0;
  } catch { /* ignore */ }
}

function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `<div class="container">© ${new Date().getFullYear()} ${escapeHtml(t('footer.text'))}</div>`;
  document.body.append(footer);
}

function itemCard(item, i = 0) {
  const badges = `<span class="badge badge-${item.type}">${escapeHtml(t(`type.${item.type}`))}</span>
    ${item.status === 'resolved' ? `<span class="badge badge-resolved">${escapeHtml(t('status.resolved'))}</span>` : ''}`;
  // Rasmi bor e'lon — rasm bilan; rasmsiz e'lon — ixcham kartochka (faqat matn)
  const media = item.image
    ? `<div class="card-media"><img src="/uploads/${encodeURIComponent(item.image)}" alt="" loading="lazy">${badges}</div>`
    : '';
  return `
    <a class="card ${item.image ? '' : 'card-compact card-' + item.type}" href="/item.html?id=${item.id}" style="--i:${Math.min(i, 12)}">
      ${media}
      <div class="card-body">
        ${item.image ? '' : `<div class="card-badges">${badges}</div>`}
        <h3>${escapeHtml(item.title)}</h3>
        <p class="meta">${ICONS.location}<span>${escapeHtml(item.location)}</span></p>
        <p class="meta">${ICONS.calendar}<span>${formatDate(item.event_date)}</span>
          <span class="chip">${escapeHtml(t(`cat.${item.category}`))}</span></p>
      </div>
    </a>`;
}

function showAlert(el, message, kind = 'error') {
  el.className = `alert alert-${kind}`;
  el.textContent = message;
  el.hidden = false;
}

// Tizimga kirmagan bo'lsa login sahifasiga yo'naltiradi
function requireLogin() {
  if (!Auth.loggedIn) {
    location.href = `/login.html?next=${encodeURIComponent(location.pathname + location.search)}`;
    return false;
  }
  return true;
}

// ===== Bildirishnomalar (toast) =====
function showToast(message, kind = 'success') {
  let box = document.getElementById('toasts');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toasts';
    box.className = 'toasts';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    document.body.append(box);
  }
  const el = document.createElement('div');
  el.className = `toast toast-${kind}`;
  el.innerHTML = `<span class="toast-icon">${kind === 'error' ? '!' : '✓'}</span><span></span>`;
  el.lastChild.textContent = message;
  box.append(el);
  setTimeout(() => {
    el.classList.add('out');
    el.addEventListener('animationend', () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 600); // animatsiya o'chirilgan bo'lsa ham
  }, 3200);
}

// Keyingi sahifada ko'rsatiladigan xabar (masalan, saqlab bo'lgach yo'naltirilganda)
function flash(message, kind = 'success') {
  try { sessionStorage.setItem('flash', JSON.stringify({ message, kind })); } catch { /* ignore */ }
}
function showFlash() {
  try {
    const raw = sessionStorage.getItem('flash');
    if (!raw) return;
    sessionStorage.removeItem('flash');
    const { message, kind } = JSON.parse(raw);
    showToast(message, kind);
  } catch { /* ignore */ }
}

// ===== Tasdiqlash oynasi (brauzerning confirm() o'rniga) =====
function confirmDialog(message, { confirmText = t('confirm.delete'), danger = true } = {}) {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="modalMsg">
        <p id="modalMsg"></p>
        <div class="modal-actions">
          <button type="button" class="btn btn-ghost" data-r="0">${escapeHtml(t('confirm.cancel'))}</button>
          <button type="button" class="btn ${danger ? 'btn-danger-solid' : ''}" data-r="1">${escapeHtml(confirmText)}</button>
        </div>
      </div>`;
    overlay.querySelector('#modalMsg').textContent = message;
    const previous = document.activeElement;
    const close = (result) => {
      document.removeEventListener('keydown', onKey);
      overlay.classList.add('out');
      setTimeout(() => overlay.remove(), 180);
      if (previous && previous.focus) previous.focus();
      resolve(result);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close(false);
      if (e.key === 'Tab') { // fokus oyna ichida qolsin
        const btns = overlay.querySelectorAll('button');
        const first = btns[0], last = btns[btns.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close(false);
      const b = e.target.closest('[data-r]');
      if (b) close(b.dataset.r === '1');
    });
    document.addEventListener('keydown', onKey);
    document.body.append(overlay);
    overlay.querySelector('[data-r="1"]').focus();
  });
}

// ===== Raqamlarni sanab chiqish animatsiyasi =====
function countUp(el, target) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || target <= 0) { el.textContent = target; return; }
  const start = performance.now();
  const dur = 700;
  const step = (now) => {
    const p = Math.min(1, (now - start) / dur);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  applyTranslations();
  showFlash();
});

const CATEGORIES = ['electronics', 'documents', 'keys', 'bags', 'clothing', 'accessories', 'books', 'other'];

function fillCategorySelect(select) {
  for (const c of CATEGORIES) {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = t(`cat.${c}`);
    select.append(opt);
  }
}
