/**
 * Cart Drawer Component — Calm Commerce
 *
 * Slide-out panel from right side with:
 * - Cart item list with quantity controls & remove item
 * - Subtotal + Checkout confirmation flow (persists order to localStorage)
 * - Backdrop with blur
 * - Keyboard dismissal (Escape)
 * - Full focus trap and focus restoration for accessibility
 */

import {
  getCart,
  getCartTotal,
  updateQuantity,
  removeFromCart,
  clearCart
} from '../store/cart.js';
import { createOrder } from '../store/orders.js';
import { showToast } from './Toast.js';

let overlay = null;
let drawer = null;
let isOpen = false;
let previousFocus = null;
let lastOrder = null;

function getFocusable(container) {
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
}

function ensureDrawerDOM() {
  if (overlay) return;

  overlay = document.createElement('div');
  overlay.className = 'cart-overlay';
  overlay.id = 'cart-overlay';
  overlay.addEventListener('click', closeCartDrawer);

  drawer = document.createElement('aside');
  drawer.className = 'cart-drawer';
  drawer.id = 'cart-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-label', 'Shopping cart');
  drawer.setAttribute('aria-modal', 'true');

  drawer.innerHTML = `
    <div class="cart-drawer-header">
      <h2 class="text-h3" style="font-size:20px">Your Cart</h2>
      <button class="icon-btn" id="cart-close" aria-label="Close cart">
        <span class="material-symbols-outlined">close</span>
      </button>
    </div>
    <div class="cart-drawer-body" id="cart-body"></div>
    <div class="cart-drawer-footer" id="cart-footer"></div>
  `;

  drawer.querySelector('#cart-close').addEventListener('click', closeCartDrawer);

  document.body.appendChild(overlay);
  document.body.appendChild(drawer);

  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeCartDrawer();
      return;
    }
    if (e.key === 'Tab') {
      const focusable = getFocusable(drawer);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener('cart-updated', () => {
    if (isOpen && !lastOrder) renderCartContents();
  });
}

function renderCartContents() {
  const body = drawer.querySelector('#cart-body');
  const footer = drawer.querySelector('#cart-footer');

  if (lastOrder) {
    body.innerHTML = `
      <div class="cart-empty" style="padding:var(--space-xl) var(--space-md)">
        <span class="material-symbols-outlined" style="opacity:1; color:var(--color-primary-container)">check_circle</span>
        <h3 class="text-h3 mb-xs" style="font-size:20px; color:var(--color-on-surface)">Order Confirmed</h3>
        <p class="text-body-sm color-secondary mb-md">
          Order <strong>${lastOrder.id}</strong> (${lastOrder.itemCount} item${lastOrder.itemCount === 1 ? '' : 's'}) for
          <strong>$${lastOrder.total.toFixed(2)}</strong> is on its way with Climate Pledge carbon-neutral delivery.
        </p>
        <button class="btn btn-primary" id="continue-shopping-btn" style="border-radius:var(--radius-md)">
          Continue Shopping
        </button>
      </div>
    `;
    footer.innerHTML = '';
    body.querySelector('#continue-shopping-btn').addEventListener('click', () => {
      lastOrder = null;
      closeCartDrawer();
    });
    return;
  }

  const items = getCart();

  if (items.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <span class="material-symbols-outlined">shopping_cart</span>
        <p class="text-body-md" style="font-weight:500">Your cart is empty</p>
        <p class="text-body-sm color-secondary" style="margin-top:var(--space-sm); margin-bottom:var(--space-lg)">
          Add some curated essentials to get started.
        </p>
        <button class="btn btn-secondary" id="browse-essentials-btn">Browse Essentials</button>
      </div>
    `;
    footer.innerHTML = '';
    body.querySelector('#browse-essentials-btn').addEventListener('click', () => {
      closeCartDrawer();
      const target = document.getElementById('products-section');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return;
  }

  body.innerHTML = items
    .map(
      ({ product, quantity }) => `
    <div class="cart-item" data-id="${product.id}">
      <div class="cart-item-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="cart-item-info">
        <span class="cart-item-title">${product.name}</span>
        <span class="cart-item-price">$${(product.price * quantity).toFixed(2)}</span>
        <div class="cart-qty-controls">
          <button class="cart-qty-btn" data-action="decrease" data-id="${product.id}" aria-label="Decrease quantity of ${product.name}">−</button>
          <span class="text-body-sm" style="min-width:20px; text-align:center">${quantity}</span>
          <button class="cart-qty-btn" data-action="increase" data-id="${product.id}" aria-label="Increase quantity of ${product.name}">+</button>
        </div>
      </div>
      <button class="cart-item-remove" data-action="remove" data-id="${product.id}" aria-label="Remove ${product.name}">
        <span class="material-symbols-outlined">delete</span>
      </button>
    </div>
  `
    )
    .join('');

  const total = getCartTotal();
  footer.innerHTML = `
    <div class="flex justify-between items-center mb-xs">
      <span class="text-body-sm color-secondary">Shipping</span>
      <span class="text-body-sm" style="color:var(--color-primary); font-weight:500">Free Carbon-Neutral</span>
    </div>
    <div class="flex justify-between items-center mb-md">
      <span class="text-body-md" style="font-weight:600">Subtotal</span>
      <span class="text-body-lg" style="font-weight:700">$${total.toFixed(2)}</span>
    </div>
    <div class="flex flex-col gap-sm">
      <button class="btn btn-primary" id="cart-checkout-btn" style="width:100%; border-radius:var(--radius-md)">
        Checkout
      </button>
      <button class="btn btn-ghost text-body-sm color-secondary" id="cart-clear-btn" style="width:100%">
        Clear Cart
      </button>
    </div>
  `;

  body.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      const item = items.find((i) => i.product.id === id);
      if (!item) return;

      if (action === 'increase') updateQuantity(id, item.quantity + 1);
      else if (action === 'decrease') updateQuantity(id, item.quantity - 1);
      else if (action === 'remove') removeFromCart(id);
    });
  });

  footer.querySelector('#cart-checkout-btn').addEventListener('click', () => {
    const order = createOrder(items, total);
    lastOrder = order;
    clearCart();
    renderCartContents();
    showToast(`Order ${order.id} placed!`, 'success');
  });

  footer.querySelector('#cart-clear-btn').addEventListener('click', () => {
    clearCart();
    showToast('Cart cleared', 'info');
  });
}

export function openCartDrawer() {
  ensureDrawerDOM();
  previousFocus = document.activeElement;
  lastOrder = null;
  renderCartContents();
  isOpen = true;

  requestAnimationFrame(() => {
    overlay.classList.add('open');
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
    drawer.querySelector('#cart-close').focus();
  });
}

export function closeCartDrawer() {
  if (!isOpen) return;
  isOpen = false;
  lastOrder = null;
  overlay.classList.remove('open');
  drawer.classList.remove('open');
  document.body.style.overflow = '';
  if (previousFocus && typeof previousFocus.focus === 'function') {
    previousFocus.focus();
  }
}
