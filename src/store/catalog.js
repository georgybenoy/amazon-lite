/**
 * Catalog Filter Store — Calm Commerce
 *
 * Manages active category, deals filter, search query, and sort order.
 * Fires 'catalog-filter-changed' CustomEvent on updates so Navbar,
 * CategoryGrid, and ProductGrid remain synchronized without tight coupling.
 */

const state = {
  category: 'All',
  search: '',
  dealsOnly: false,
  sortBy: 'featured'
};

function notify() {
  window.dispatchEvent(
    new CustomEvent('catalog-filter-changed', { detail: { ...state } })
  );
}

export function getCatalogFilters() {
  return { ...state };
}

export function setCategoryFilter(category) {
  const next = category || 'All';
  if (state.category === next && !state.dealsOnly) return;
  state.category = next;
  state.dealsOnly = false;
  notify();
}

export function setSearchQuery(query) {
  const next = String(query || '');
  if (state.search === next) return;
  state.search = next;
  notify();
}

export function setDealsOnly(enabled) {
  const next = Boolean(enabled);
  if (state.dealsOnly === next) return;
  state.dealsOnly = next;
  if (next) state.category = 'All';
  notify();
}

export function setSortBy(sortBy) {
  const allowed = ['featured', 'price-asc', 'price-desc', 'rating-desc'];
  const next = allowed.includes(sortBy) ? sortBy : 'featured';
  if (state.sortBy === next) return;
  state.sortBy = next;
  notify();
}

export function resetCatalogFilters() {
  state.category = 'All';
  state.search = '';
  state.dealsOnly = false;
  state.sortBy = 'featured';
  notify();
}
