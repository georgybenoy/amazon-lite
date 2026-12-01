/**
 * Main Entry Point — Calm Commerce
 *
 * Bootstraps the application:
 * 1. Initializes theme (dark mode)
 * 2. Renders the persistent navbar
 * 3. Sets up hash-based router ('/' and '/deals')
 * 4. Renders initial route
 *
 * Architecture: Vanilla JS ES Modules — no framework, no bundler.
 */

import { initTheme } from './src/store/theme.js';
import { setDealsOnly } from './src/store/catalog.js';
import { renderNavbar } from './src/components/Navbar.js';
import { addRoute, initRouter } from './src/utils/router.js';
import { renderHome } from './src/pages/Home.js';

// ── 1. Theme ─────────────────────────────────────────────
initTheme();

// ── 2. Persistent Navbar ─────────────────────────────────
document.body.prepend(renderNavbar());

// ── 3. Register Routes ───────────────────────────────────
addRoute('/', () => {
  setDealsOnly(false);
  renderHome();
});

addRoute('/deals', () => {
  setDealsOnly(true);
  renderHome();
  requestAnimationFrame(() => {
    const target = document.getElementById('products-section');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ── 4. Boot Router ───────────────────────────────────────
initRouter();
