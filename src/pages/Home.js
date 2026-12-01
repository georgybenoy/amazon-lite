/**
 * Home Page — Calm Commerce
 *
 * Composes all sections into the home page layout.
 * Each section is a self-contained component returning DOM elements.
 */

import { renderHero } from '../components/Hero.js';
import { renderCategoryGrid } from '../components/CategoryGrid.js';
import { renderProductGrid } from '../components/ProductGrid.js';
import { renderFeatureSection } from '../components/FeatureSection.js';
import { renderFooter } from '../components/Footer.js';
import { openModal } from '../components/Modal.js';
import { initScrollAnimations } from '../utils/observer.js';

function openHelpModal() {
  openModal({
    title: 'Calm Commerce Guide',
    content: `
      <div class="flex flex-col gap-md">
        <p class="text-body-md color-secondary">
          Amazon Lite replaces marketplace clutter with intentional shopping tools:
        </p>
        <div class="order-card" style="margin-bottom:0">
          <p style="font-weight:600; margin-bottom:4px">Focus Mode</p>
          <p class="text-body-sm color-secondary">Toggle Focus Mode in the top bar to dim promotional sections and concentrate strictly on products.</p>
        </div>
        <div class="order-card" style="margin-bottom:0">
          <p style="font-weight:600; margin-bottom:4px">Keyboard Shortcuts</p>
          <p class="text-body-sm color-secondary">Press <strong>/</strong> to focus search, <strong>Enter</strong> to jump to results, and <strong>Esc</strong> to close modals or drawers.</p>
        </div>
        <div class="order-card" style="margin-bottom:0">
          <p style="font-weight:600; margin-bottom:4px">Quick View & Cart</p>
          <p class="text-body-sm color-secondary">Click any product image or title to inspect details, or add straight to your persistent cart.</p>
        </div>
      </div>
    `
  });
}

export function renderHome() {
  const app = document.getElementById('app');
  app.innerHTML = '';

  const main = document.createElement('main');
  main.id = 'main-content';
  main.style.paddingTop = '64px';

  main.appendChild(renderHero());
  main.appendChild(renderCategoryGrid());
  main.appendChild(renderProductGrid());
  main.appendChild(renderFeatureSection());

  app.appendChild(main);
  app.appendChild(renderFooter());

  const fab = document.createElement('div');
  fab.className = 'fab focus-suppress';
  fab.innerHTML = `
    <button type="button" id="help-fab-btn" aria-label="Calm Commerce help and shortcuts">
      <span class="material-symbols-outlined" style="font-variation-settings:'FILL' 1">help</span>
    </button>
  `;
  fab.querySelector('#help-fab-btn').addEventListener('click', openHelpModal);
  app.appendChild(fab);

  requestAnimationFrame(() => initScrollAnimations());

  window.addEventListener(
    'products-rendered',
    () => {
      requestAnimationFrame(() => initScrollAnimations());
    },
    { once: true }
  );
}
