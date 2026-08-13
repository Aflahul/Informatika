import { NAV_ITEMS, SITE } from '../config/site.js';
import { sitePath } from '../utils/paths.js';

function isActive(itemId, currentPage) {
  return currentPage === itemId || (currentPage === 'material' && itemId === 'materials');
}

function navigationMarkup(base, currentPage) {
  return NAV_ITEMS.map((item) => `
    <a href="${sitePath(base, item.path)}"${isActive(item.id, currentPage) ? ' aria-current="page"' : ''}>${item.label}</a>`).join('');
}

function setupMenu(host) {
  const toggle = host.querySelector('.rbi-menu-toggle');
  const menu = host.querySelector('.rbi-menu');
  if (!toggle || !menu) return;

  const close = () => {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Buka menu');
  };

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  });
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
}

export function mountHeader(host, { base = '.', currentPage = '' } = {}) {
  if (!host) return;
  host.innerHTML = `
    <a class="rbi-skip-link" href="#konten">Lewati ke konten utama</a>
    <header class="rbi-header">
      <nav class="rbi-nav" aria-label="Navigasi utama">
        <a class="rbi-brand" href="${sitePath(base)}" aria-label="${SITE.name}, ke beranda">
          <span class="rbi-brand-mark" aria-hidden="true">${SITE.shortName}</span>
          <span class="rbi-brand-label">${SITE.name}</span>
        </a>
        <button class="rbi-menu-toggle" type="button" aria-expanded="false" aria-controls="rbi-menu" aria-label="Buka menu">☰</button>
        <div class="rbi-menu" id="rbi-menu">${navigationMarkup(base, currentPage)}</div>
      </nav>
    </header>`;
  setupMenu(host);
}
