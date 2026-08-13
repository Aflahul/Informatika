import { SITE } from '../config/site.js';
import { sitePath } from '../utils/paths.js';

export function mountFooter(host, { base = '.' } = {}) {
  if (!host) return;
  host.innerHTML = `
    <footer class="rbi-footer">
      <div class="rbi-footer-inner">
        <div>
          <p><strong>${SITE.name}</strong></p>
          <p><small>${SITE.description}</small></p>
          <p><small>Dikembangkan oleh ${SITE.author}</small></p>
        </div>
        <nav class="rbi-footer-links" aria-label="Navigasi footer">
          <a href="${sitePath(base)}">Beranda</a>
          <a href="${sitePath(base, 'materi/')}">Materi</a>
          <a href="${sitePath(base, 'about/')}">Tentang</a>
          <a href="${SITE.profileUrl}" target="_blank" rel="noopener noreferrer">Profil lengkap ↗</a>
        </nav>
      </div>
    </footer>`;
}
