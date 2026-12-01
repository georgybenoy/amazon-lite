/**
 * CategoryCard Component — Calm Commerce
 *
 * Renders a single category tile with Material icon, label,
 * active selection state, and filter interaction.
 * @param {{ name: string, icon: string }} category
 * @returns {HTMLElement}
 */

import { getCatalogFilters, setCategoryFilter } from '../store/catalog.js';

export function renderCategoryCard(category) {
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'category-tile animate-on-scroll';
  tile.dataset.category = category.name;
  tile.setAttribute('aria-label', `Filter by ${category.name}`);
  tile.setAttribute('aria-pressed', 'false');

  tile.innerHTML = `
    <span class="material-symbols-outlined icon">${category.icon}</span>
    <span class="label">${category.name}</span>
  `;

  tile.addEventListener('click', () => {
    const current = getCatalogFilters();
    const isAlreadyActive = current.category === category.name && !current.dealsOnly;
    setCategoryFilter(isAlreadyActive ? 'All' : category.name);

    const target = document.getElementById('products-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  return tile;
}
