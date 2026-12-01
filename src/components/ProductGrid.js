/**
 * ProductGrid Component — Calm Commerce
 *
 * Renders skeleton loading placeholders on initial mount, then renders
 * filtered and sorted products through ProductCard. Listens to
 * 'catalog-filter-changed' for instant live updates.
 */

import { products } from '../data/products.js';
import { categories } from '../data/categories.js';
import {
  getCatalogFilters,
  setCategoryFilter,
  setDealsOnly,
  setSortBy,
  resetCatalogFilters
} from '../store/catalog.js';
import { initScrollAnimations } from '../utils/observer.js';
import { renderProductCard } from './ProductCard.js';

function skeletonCard() {
  return `
    <div class="skeleton-card">
      <div class="skeleton skeleton-image"></div>
      <div class="skeleton-text">
        <div class="skeleton skeleton-line"></div>
        <div class="skeleton skeleton-line"></div>
        <div class="skeleton skeleton-btn"></div>
      </div>
    </div>
  `;
}

function getFilteredProducts() {
  const { category, search, dealsOnly, sortBy } = getCatalogFilters();
  const q = search.trim().toLowerCase();

  let list = products.filter((item) => {
    if (dealsOnly && !item.badge) return false;
    if (!dealsOnly && category !== 'All' && item.category !== category) return false;
    if (q) {
      const haystack = `${item.name} ${item.category} ${item.badge || ''} ${item.description || ''}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  if (sortBy === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating-desc') {
    list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  return list;
}

export function renderProductGrid() {
  const section = document.createElement('section');
  section.className = 'section-padding';
  section.id = 'products-section';
  section.style.backgroundColor = 'var(--color-surface-container-lowest)';
  section.setAttribute('aria-label', 'Product listings');

  const inner = document.createElement('div');
  inner.className = 'container';

  const toolbar = document.createElement('div');
  toolbar.className = 'product-toolbar';
  toolbar.innerHTML = `
    <div>
      <h2 class="text-h2 mb-xs" id="products-heading">Essentials for You</h2>
      <p class="color-secondary text-body-md" id="products-subheading">
        Hand-picked items that align with your lifestyle.
      </p>
    </div>
    <div class="toolbar-controls">
      <span class="text-body-sm color-secondary" id="products-count"></span>
      <select class="sort-select" id="products-sort" aria-label="Sort products">
        <option value="featured">Sort: Featured</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Top Rated</option>
      </select>
    </div>
  `;

  const pills = document.createElement('div');
  pills.className = 'filter-pills';
  pills.setAttribute('role', 'group');
  pills.setAttribute('aria-label', 'Filter products');

  const pillDefs = [
    { label: 'All', type: 'all' },
    { label: 'Deals', type: 'deals' },
    ...categories.map((c) => ({ label: c.name, type: 'category' }))
  ];

  pills.innerHTML = pillDefs
    .map(
      (p) =>
        `<button type="button" class="filter-pill" data-type="${p.type}" data-value="${p.label}">${p.label}</button>`
    )
    .join('');

  const grid = document.createElement('div');
  grid.className = 'grid-products stagger-children';
  grid.id = 'product-grid';

  grid.innerHTML = Array(8).fill('').map(() => skeletonCard()).join('');

  inner.appendChild(toolbar);
  inner.appendChild(pills);
  inner.appendChild(grid);
  section.appendChild(inner);

  const headingEl = toolbar.querySelector('#products-heading');
  const subheadingEl = toolbar.querySelector('#products-subheading');
  const countEl = toolbar.querySelector('#products-count');
  const sortEl = toolbar.querySelector('#products-sort');

  let hasHydrated = false;

  function syncToolbarUI(filteredCount) {
    const { category, search, dealsOnly, sortBy } = getCatalogFilters();

    if (search.trim()) {
      headingEl.textContent = `Results for "${search.trim()}"`;
      subheadingEl.textContent = 'Filtered cleanly across all curated essentials.';
    } else if (dealsOnly) {
      headingEl.textContent = 'Curated Deals & Highlights';
      subheadingEl.textContent = 'Limited offers, top-rated picks, and seasonal favorites.';
    } else if (category !== 'All') {
      headingEl.textContent = category;
      subheadingEl.textContent = `Intentional essentials in ${category}.`;
    } else {
      headingEl.textContent = 'Essentials for You';
      subheadingEl.textContent = 'Hand-picked items that align with your lifestyle.';
    }

    countEl.textContent = `${filteredCount} item${filteredCount === 1 ? '' : 's'}`;
    if (sortEl.value !== sortBy) sortEl.value = sortBy;

    pills.querySelectorAll('.filter-pill').forEach((btn) => {
      const { type, value } = btn.dataset;
      let active = false;
      if (type === 'deals') active = dealsOnly;
      else if (type === 'all') active = !dealsOnly && category === 'All';
      else if (type === 'category') active = !dealsOnly && category === value;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderCards(immediateReveal = false) {
    const list = getFilteredProducts();
    syncToolbarUI(list.length);
    grid.innerHTML = '';

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <span class="material-symbols-outlined">search_off</span>
          <h3 class="text-h3 mb-xs" style="font-size:20px">No matching essentials</h3>
          <p class="text-body-sm color-secondary mb-lg">
            Try a different keyword or reset your active filters.
          </p>
          <button type="button" class="btn btn-primary" id="empty-reset-btn">Reset Filters</button>
        </div>
      `;
      grid.querySelector('#empty-reset-btn').addEventListener('click', resetCatalogFilters);
      return;
    }

    list.forEach((product) => {
      const card = renderProductCard(product);
      if (immediateReveal) card.classList.add('visible');
      grid.appendChild(card);
    });

    if (!immediateReveal) {
      initScrollAnimations(grid);
    }
  }

  pills.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    const { type, value } = btn.dataset;
    if (type === 'deals') setDealsOnly(true);
    else if (type === 'all') setCategoryFilter('All');
    else setCategoryFilter(value);
  });

  sortEl.addEventListener('change', (e) => {
    setSortBy(e.target.value);
  });

  window.addEventListener('catalog-filter-changed', () => {
    if (hasHydrated) renderCards(true);
  });

  requestAnimationFrame(() => {
    setTimeout(() => {
      hasHydrated = true;
      renderCards(false);
      window.dispatchEvent(new CustomEvent('products-rendered'));
    }, 350);
  });

  return section;
}
