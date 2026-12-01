/**
 * ProductCard Component — Calm Commerce
 *
 * Reusable card that accepts a product object and renders:
 * - Lazy-loaded image with fallback + Quick View trigger
 * - Optional badge
 * - Title, category, rating, Climate Pledge tag, price
 * - "Add to Cart" button wired to cart store + toast + micro-feedback
 *
 * @param {object} product
 * @returns {HTMLElement}
 */

import { addToCart } from '../store/cart.js';
import { showToast } from './Toast.js';
import { openModal, closeModal } from './Modal.js';

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23f3f4f5'/%3E%3Ccircle cx='200' cy='230' r='56' fill='%23e1e3e4'/%3E%3Cpath d='M165 255l24-28 20 22 14-16 22 22H165z' fill='%239ca3af'/%3E%3C/svg%3E";

function openQuickView(product) {
  const wrapper = document.createElement('div');
  wrapper.className = 'quick-view-grid';

  wrapper.innerHTML = `
    <div class="quick-view-img">
      <img src="${product.image}" alt="${product.name}" />
    </div>
    <div class="flex flex-col justify-between" style="gap:var(--space-md)">
      <div>
        <div class="flex items-center justify-between gap-sm mb-xs">
          <span class="text-label-caps color-secondary">${product.category}</span>
          ${
            product.ecoFriendly
              ? `<span class="card-eco-tag"><span class="material-symbols-outlined" style="font-size:13px; color:var(--color-primary)">eco</span>Climate Pledge</span>`
              : ''
          }
        </div>
        <h3 class="text-h3 mb-xs">${product.name}</h3>
        <div class="card-meta">
          <span class="card-rating">
            <span class="material-symbols-outlined">star</span>
            ${(product.rating || 4.7).toFixed(1)}
          </span>
          <span>•</span>
          <span>In Stock • Free Calm Delivery</span>
        </div>
        <p class="text-body-md color-secondary mb-lg">${product.description || ''}</p>
        <p style="font-size:24px; font-weight:700; color:var(--color-primary)">$${product.price.toFixed(2)}</p>
      </div>

      <div class="flex flex-col gap-sm">
        <button class="btn btn-primary" id="qv-add-btn" style="width:100%; border-radius:var(--radius-md)">
          <span class="material-symbols-outlined" style="font-size:18px">add_shopping_cart</span>
          Add to Cart
        </button>
      </div>
    </div>
  `;

  const img = wrapper.querySelector('img');
  img.addEventListener('error', () => {
    if (img.src !== FALLBACK_IMAGE) img.src = FALLBACK_IMAGE;
  });

  wrapper.querySelector('#qv-add-btn').addEventListener('click', () => {
    addToCart(product);
    showToast(`${product.name} added to cart`, 'success');
    closeModal();
  });

  openModal({ title: 'Product Details', content: wrapper });
}

export function renderProductCard(product) {
  const article = document.createElement('article');
  article.className = 'card animate-on-scroll';
  article.id = `product-${product.id}`;

  const badgeHTML = product.badge
    ? `<span class="badge badge-${product.badgeType}">${product.badge}</span>`
    : '';

  const ecoHTML = product.ecoFriendly
    ? `<span class="card-eco-tag"><span class="material-symbols-outlined" style="font-size:13px; color:var(--color-primary)">eco</span>Eco</span>`
    : '';

  article.innerHTML = `
    <div class="card-image-wrap" role="button" tabindex="0" aria-label="View details for ${product.name}">
      <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
      />
      ${badgeHTML}
    </div>
    <div class="card-body">
      <div class="flex justify-between items-start gap-sm mb-xs">
        <div>
          <button type="button" class="card-title-btn">${product.name}</button>
          <p class="text-body-sm color-secondary">${product.category}</p>
        </div>
        <span class="color-primary" style="font-weight:600; flex-shrink:0">$${product.price.toFixed(2)}</span>
      </div>
      <div class="card-meta">
        <span class="card-rating">
          <span class="material-symbols-outlined">star</span>
          ${(product.rating || 4.7).toFixed(1)}
        </span>
        ${ecoHTML}
      </div>
      <button class="btn btn-cart" aria-label="Add ${product.name} to cart">
        <span class="material-symbols-outlined" style="font-size:18px">add_shopping_cart</span>
        <span class="btn-cart-label">Add to Cart</span>
      </button>
    </div>
  `;

  const img = article.querySelector('.card-image-wrap img');
  img.addEventListener('error', () => {
    if (img.src !== FALLBACK_IMAGE) img.src = FALLBACK_IMAGE;
  });

  const imageWrap = article.querySelector('.card-image-wrap');
  const titleBtn = article.querySelector('.card-title-btn');

  imageWrap.addEventListener('click', () => openQuickView(product));
  imageWrap.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openQuickView(product);
    }
  });
  titleBtn.addEventListener('click', () => openQuickView(product));

  const cartBtn = article.querySelector('.btn-cart');
  const cartLabel = article.querySelector('.btn-cart-label');
  cartBtn.addEventListener('click', () => {
    addToCart(product);
    showToast(`${product.name} added to cart`, 'success');

    cartBtn.classList.add('added');
    cartLabel.textContent = 'Added';
    cartBtn.style.transform = 'scale(0.97)';
    setTimeout(() => {
      cartBtn.style.transform = '';
      cartBtn.classList.remove('added');
      cartLabel.textContent = 'Add to Cart';
    }, 650);
  });

  return article;
}
