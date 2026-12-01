/**
 * Navbar Component — Calm Commerce
 *
 * Sticky header with:
 * - Scroll-shrink behavior
 * - Focus mode toggle + mobile menu drawer
 * - Dark mode toggle (synced with initial theme)
 * - Live search synced with catalog store ('/' shortcut to focus)
 * - Account & Orders modal trigger
 * - Live cart badge (listens to 'cart-updated' event)
 */

import { toggleDarkMode, isDark } from '../store/theme.js';
import { toggleFocusMode, isFocusActive } from '../store/focus.js';
import { getCartCount } from '../store/cart.js';
import {
  getCatalogFilters,
  setSearchQuery,
  setDealsOnly,
  resetCatalogFilters
} from '../store/catalog.js';
import { getOrders } from '../store/orders.js';
import { openCartDrawer } from './CartDrawer.js';
import { openModal } from './Modal.js';
import { showToast } from './Toast.js';

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function openAccountModal() {
  const orders = getOrders();
  const ordersMarkup = orders.length
    ? orders
        .map(
          (order) => `
      <div class="order-card">
        <div class="flex justify-between items-center mb-xs">
          <strong style="font-size:14px">${order.id}</strong>
          <span class="color-primary" style="font-weight:600">$${order.total.toFixed(2)}</span>
        </div>
        <p class="text-body-sm color-secondary">
          ${order.itemCount} item${order.itemCount === 1 ? '' : 's'} • ${new Date(order.createdAt).toLocaleDateString()}
        </p>
        <p class="text-body-sm color-muted" style="margin-top:4px">
          ${order.items.map((i) => `${i.name} ×${i.quantity}`).join(', ')}
        </p>
      </div>`
        )
        .join('')
    : `<p class="text-body-sm color-secondary">No orders placed yet. Items you check out will appear here.</p>`;

  openModal({
    title: 'Account & Orders',
    content: `
      <div>
        <div class="order-card" style="margin-bottom:var(--space-lg)">
          <div class="flex items-center gap-md">
            <span class="material-symbols-outlined color-primary" style="font-size:32px">account_circle</span>
            <div>
              <p style="font-weight:600">Calm Commerce Guest</p>
              <p class="text-body-sm color-secondary">
                Theme: ${isDark() ? 'Dark' : 'Light'} • Focus Mode: ${isFocusActive() ? 'On' : 'Off'}
              </p>
            </div>
          </div>
        </div>
        <h3 style="font-size:15px; font-weight:600; margin-bottom:var(--space-sm)">Recent Orders</h3>
        ${ordersMarkup}
      </div>
    `
  });
}

export function renderNavbar() {
  const header = document.createElement('header');
  header.className = 'navbar';
  header.id = 'main-navbar';

  const initialCount = getCartCount();
  const initialThemeIcon = isDark() ? 'light_mode' : 'dark_mode';

  header.innerHTML = `
    <div class="navbar-inner">
      <!-- Brand + Nav -->
      <div class="flex items-center gap-lg">
        <button class="icon-btn mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false">
          <span class="material-symbols-outlined">menu</span>
        </button>
        <a href="#/" class="nav-brand" id="nav-brand-link" aria-label="Amazon Lite Home">Amazon Lite</a>
        <nav class="nav-links" aria-label="Main navigation">
          <a href="#/" class="nav-link active" id="nav-categories">Categories</a>
          <a href="#/deals" class="nav-link" id="nav-deals">Deals</a>
          <button class="nav-link" id="focus-toggle" aria-label="Toggle focus mode" aria-pressed="false">
            <span class="material-symbols-outlined" style="font-size:18px">visibility_off</span>
            Focus Mode
          </button>
        </nav>
      </div>

      <!-- Desktop Search -->
      <div class="search-wrap">
        <span class="material-symbols-outlined search-icon">search</span>
        <input
          type="text"
          class="search-input"
          id="desktop-search"
          placeholder="Search with intent... (Press /)"
          aria-label="Search products"
          autocomplete="off"
        />
        <button class="search-clear" id="desktop-search-clear" aria-label="Clear search">
          <span class="material-symbols-outlined" style="font-size:16px">close</span>
        </button>
      </div>

      <!-- Trailing Icons -->
      <div class="flex items-center gap-md">
        <button class="icon-btn" id="theme-toggle" aria-label="Toggle dark mode">
          <span class="material-symbols-outlined">${initialThemeIcon}</span>
        </button>
        <button class="icon-btn" id="account-btn" aria-label="User account and orders">
          <span class="material-symbols-outlined">person</span>
        </button>
        <button class="icon-btn" id="cart-toggle" aria-label="Open shopping cart">
          <span class="material-symbols-outlined">shopping_cart</span>
          <span class="cart-badge" id="cart-badge" data-count="${initialCount}">${initialCount}</span>
        </button>
      </div>
    </div>

    <!-- Mobile Drawer Panel -->
    <div class="mobile-panel" id="mobile-panel" aria-label="Mobile menu">
      <div class="search-wrap" style="margin:0; max-width:none;">
        <span class="material-symbols-outlined search-icon">search</span>
        <input
          type="text"
          class="search-input"
          id="mobile-search"
          placeholder="Search with intent..."
          aria-label="Search products on mobile"
          autocomplete="off"
        />
        <button class="search-clear" id="mobile-search-clear" aria-label="Clear mobile search">
          <span class="material-symbols-outlined" style="font-size:16px">close</span>
        </button>
      </div>
      <div class="mobile-nav-list">
        <button class="mobile-nav-item" id="mobile-nav-categories">
          <span>Categories</span>
          <span class="material-symbols-outlined" style="font-size:18px">grid_view</span>
        </button>
        <button class="mobile-nav-item" id="mobile-nav-deals">
          <span>Deals</span>
          <span class="material-symbols-outlined" style="font-size:18px">local_offer</span>
        </button>
        <button class="mobile-nav-item" id="mobile-focus-toggle" aria-pressed="false">
          <span>Focus Mode</span>
          <span class="material-symbols-outlined" style="font-size:18px">visibility_off</span>
        </button>
      </div>
    </div>
  `;

  // ── Scroll shrink ──────────────────────────────────────
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        header.classList.toggle('shrunk', window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  });

  // ── Brand & Navigation ─────────────────────────────────
  const navCategories = header.querySelector('#nav-categories');
  const navDeals = header.querySelector('#nav-deals');
  const mobilePanel = header.querySelector('#mobile-panel');
  const mobileMenuBtn = header.querySelector('#mobile-menu-toggle');

  function closeMobilePanel() {
    mobilePanel.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenuBtn.querySelector('.material-symbols-outlined').textContent = 'menu';
  }

  mobileMenuBtn.addEventListener('click', () => {
    const opening = !mobilePanel.classList.contains('open');
    mobilePanel.classList.toggle('open', opening);
    mobileMenuBtn.setAttribute('aria-expanded', String(opening));
    mobileMenuBtn.querySelector('.material-symbols-outlined').textContent = opening ? 'close' : 'menu';
  });

  header.querySelector('#nav-brand-link').addEventListener('click', () => {
    resetCatalogFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function activateCategories(e) {
    if (e) e.preventDefault();
    setDealsOnly(false);
    if (window.location.hash !== '#/' && window.location.hash !== '') {
      window.location.hash = '#/';
    }
    closeMobilePanel();
    requestAnimationFrame(() => scrollToSection('categories-section'));
  }

  function activateDeals(e) {
    if (e) e.preventDefault();
    setDealsOnly(true);
    closeMobilePanel();
    requestAnimationFrame(() => scrollToSection('products-section'));
  }

  navCategories.addEventListener('click', activateCategories);
  navDeals.addEventListener('click', activateDeals);
  header.querySelector('#mobile-nav-categories').addEventListener('click', activateCategories);
  header.querySelector('#mobile-nav-deals').addEventListener('click', activateDeals);

  window.addEventListener('catalog-filter-changed', (e) => {
    const { dealsOnly, search } = e.detail;
    navDeals.classList.toggle('active', dealsOnly);
    navCategories.classList.toggle('active', !dealsOnly);

    // Keep desktop & mobile search inputs synchronized
    [desktopInput, mobileInput].forEach((input) => {
      if (input.value !== search) input.value = search;
    });
    desktopClear.classList.toggle('visible', search.length > 0);
    mobileClear.classList.toggle('visible', search.length > 0);
  });

  // ── Search Wiring (Desktop + Mobile) ───────────────────
  const desktopInput = header.querySelector('#desktop-search');
  const mobileInput = header.querySelector('#mobile-search');
  const desktopClear = header.querySelector('#desktop-search-clear');
  const mobileClear = header.querySelector('#mobile-search-clear');

  function bindSearch(input, clearBtn) {
    input.addEventListener('input', (e) => {
      setSearchQuery(e.target.value);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        scrollToSection('products-section');
      } else if (e.key === 'Escape') {
        setSearchQuery('');
        input.blur();
      }
    });
    clearBtn.addEventListener('click', () => {
      setSearchQuery('');
      input.focus();
    });
  }

  bindSearch(desktopInput, desktopClear);
  bindSearch(mobileInput, mobileClear);

  // Global '/' shortcut to focus search
  document.addEventListener('keydown', (e) => {
    if (
      e.key === '/' &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.altKey &&
      !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
    ) {
      e.preventDefault();
      if (window.innerWidth <= 640) {
        if (!mobilePanel.classList.contains('open')) mobileMenuBtn.click();
        mobileInput.focus();
      } else {
        desktopInput.focus();
      }
    }
  });

  // ── Focus mode toggle ─────────────────────────────────
  const focusBtn = header.querySelector('#focus-toggle');
  const mobileFocusBtn = header.querySelector('#mobile-focus-toggle');

  function syncFocusUI() {
    const active = isFocusActive();
    [focusBtn, mobileFocusBtn].forEach((btn) => {
      const icon = btn.querySelector('.material-symbols-outlined');
      icon.textContent = active ? 'visibility' : 'visibility_off';
      btn.setAttribute('aria-pressed', String(active));
    });
    focusBtn.classList.toggle('color-primary', active);
  }

  function handleFocusToggle() {
    toggleFocusMode();
    syncFocusUI();
    showToast(
      isFocusActive() ? 'Focus Mode on — distractions dimmed' : 'Focus Mode off',
      'info'
    );
  }

  focusBtn.addEventListener('click', handleFocusToggle);
  mobileFocusBtn.addEventListener('click', handleFocusToggle);

  // ── Dark mode toggle ──────────────────────────────────
  const themeBtn = header.querySelector('#theme-toggle');
  themeBtn.addEventListener('click', () => {
    toggleDarkMode();
    const icon = themeBtn.querySelector('.material-symbols-outlined');
    icon.textContent = isDark() ? 'light_mode' : 'dark_mode';
  });

  // ── Account modal ─────────────────────────────────────
  header.querySelector('#account-btn').addEventListener('click', openAccountModal);

  // ── Cart badge live update ────────────────────────────
  const badge = header.querySelector('#cart-badge');
  window.addEventListener('cart-updated', () => {
    const count = getCartCount();
    badge.textContent = count;
    badge.dataset.count = String(count);
    badge.classList.add('bump');
    setTimeout(() => badge.classList.remove('bump'), 300);
  });

  // ── Cart drawer open ──────────────────────────────────
  header.querySelector('#cart-toggle').addEventListener('click', openCartDrawer);

  // Sync initial filters if loaded on #/deals
  const current = getCatalogFilters();
  if (current.dealsOnly) {
    navDeals.classList.add('active');
    navCategories.classList.remove('active');
  }

  return header;
}
