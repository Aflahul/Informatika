import { mountFooter } from './components/footer.js';
import { mountHeader } from './components/header.js';
import { mountMaterialCatalog } from './components/material-catalog.js';
import { MATERIALS } from './data/materials.js';
import { setupReveal } from './features/reveal.js';

function initSite() {
  const { base = '.', page = '', materialLimit } = document.body.dataset;
  mountHeader(document.querySelector('[data-site-header]'), { base, currentPage: page });
  mountFooter(document.querySelector('[data-site-footer]'), { base });
  mountMaterialCatalog(document.querySelector('[data-material-catalog]'), {
    base,
    limit: materialLimit ? Number(materialLimit) : undefined,
  });
  setupReveal();
}

globalThis.RBISite = Object.freeze({ MATERIALS, initSite });
initSite();
