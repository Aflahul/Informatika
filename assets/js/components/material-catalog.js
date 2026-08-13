import { MATERIALS } from '../data/materials.js';
import { sitePath } from '../utils/paths.js';

export function createMaterialCard(material, { base = '.' } = {}) {
  const article = document.createElement('article');
  article.className = 'rbi-material-card';
  article.style.setProperty('--accent', material.accent);
  article.dataset.reveal = '';
  article.innerHTML = `
    <div class="rbi-card-head">
      <span class="rbi-number">${material.number}</span>
      <span class="rbi-status">${material.status}</span>
    </div>
    <h2>${material.title}</h2>
    <p>${material.description}</p>
    <ul class="rbi-topics">${material.topics.map((topic) => `<li>${topic}</li>`).join('')}</ul>
    <a class="rbi-card-link" href="${sitePath(base, `materi/${material.slug}/`)}">Buka materi <span aria-hidden="true">→</span></a>`;
  return article;
}

export function mountMaterialCatalog(host, { base = '.', limit } = {}) {
  if (!host) return;
  const selected = Number.isInteger(limit) ? MATERIALS.slice(0, limit) : MATERIALS;
  host.replaceChildren(...selected.map((material) => createMaterialCard(material, { base })));
  if (!selected.length) host.innerHTML = '<p class="rbi-empty">Materi belum tersedia.</p>';
}
