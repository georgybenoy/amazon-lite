/**
 * Footer Component — Calm Commerce
 *
 * Minimal footer with copyright and interactive policy modals.
 */

import { openModal } from './Modal.js';

const INFO_CONTENT = {
  accessibility: {
    title: 'Accessibility Statement',
    body: `
      <p class="text-body-md color-secondary mb-md">
        Amazon Lite is designed around WCAG 2.1 AA contrast ratios, full keyboard navigation, skip-to-content landmarks, focus traps in drawers/modals, and <code>prefers-reduced-motion</code> support.
      </p>
      <p class="text-body-sm color-secondary">
        Press <strong>/</strong> to jump to search, <strong>Tab</strong> to move through cards and actions, and <strong>Esc</strong> to close any overlay.
      </p>
    `
  },
  privacy: {
    title: 'Privacy Policy',
    body: `
      <p class="text-body-md color-secondary mb-md">
        Calm Commerce operates with zero third-party tracking pixels, zero behavioral ad profiles, and zero dark-pattern notifications.
      </p>
      <p class="text-body-sm color-secondary">
        Your shopping cart, theme preference, and demo order history are stored locally in your browser's <code>localStorage</code> and never leave your device.
      </p>
    `
  },
  sustainability: {
    title: 'Sustainability Standards',
    body: `
      <p class="text-body-md color-secondary mb-md">
        We curate fewer, higher-quality essentials to minimize return waste and encourage intentional purchasing.
      </p>
      <p class="text-body-sm color-secondary">
        Eco-tagged products are sourced with recycled materials, energy-efficient electronics standby modes, and minimal recyclable packaging.
      </p>
    `
  }
};

export function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';

  footer.innerHTML = `
    <div class="footer-inner">
      <div class="footer-copy">
        © ${new Date().getFullYear()} Amazon Lite. Designed for Calm Commerce.
      </div>
      <nav class="footer-links" aria-label="Footer navigation">
        <button type="button" class="footer-link" data-info="accessibility">Accessibility</button>
        <button type="button" class="footer-link" data-info="privacy">Privacy Policy</button>
        <button type="button" class="footer-link" data-info="sustainability">Sustainability</button>
      </nav>
    </div>
  `;

  footer.querySelectorAll('[data-info]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const entry = INFO_CONTENT[btn.dataset.info];
      if (entry) openModal({ title: entry.title, content: entry.body });
    });
  });

  return footer;
}
