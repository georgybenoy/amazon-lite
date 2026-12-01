/**
 * CategoryGrid Component — Calm Commerce
 *
 * Maps the categories dataset through CategoryCard and wraps
 * in a responsive grid with section heading and filter sync.
 */

import { categories } from '../data/categories.js';
import { getCatalogFilters, resetCatalogFilters } from '../store/catalog.js';
import { renderCategoryCard } from './CategoryCard.js';

export function renderCategoryGrid() {
  const section = document.createElement('section');
  section.className = 'section-padding container focus-suppress';
  section.id = 'categories-section';
  section.setAttribute('aria-label', 'Product categories');

  const headerRow = document.createElement('div');
  headerRow.className = 'flex items-center justify-between mb-lg';
  headerRow.innerHTML = `
    <h2 class="text-h3">Curated Categories</h2>
    <button type="button" class="color-primary text-body-sm" id="categories-view-all" style="font-weight:500">View all</button>
  `;

  const grid = document.createElement('div');
  grid.className = 'grid-categories stagger-children';

  categories.forEach((cat) => {
    grid.appendChild(renderCategoryCard(cat));
  });

  section.appendChild(headerRow);
  section.appendChild(grid);

  function syncActiveTile() {
    const { category, dealsOnly } = getCatalogFilters();
    grid.querySelectorAll('.category-tile').forEach((tile) => {
      const active = !dealsOnly && tile.dataset.category === category;
      tile.classList.toggle('active', active);
      tile.setAttribute('aria-pressed', String(active));
    });
  }

  headerRow.querySelector('#categories-view-all').addEventListener('click', () => {
    resetCatalogFilters();
    const target = document.getElementById('products-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  window.addEventListener('catalog-filter-changed', syncActiveTile);
  syncActiveTile();

  return section;
}
