/**
 * Orders Store — Calm Commerce
 *
 * Persists placed orders locally so the Checkout flow and Account modal
 * provide a complete, verifiable end-to-end e-commerce loop.
 */

const STORAGE_KEY = 'calm-commerce-orders';

let orders = [];

function hydrate() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) orders = parsed;
  } catch {
    orders = [];
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage restrictions
  }
}

export function createOrder(items, total) {
  const order = {
    id: `ORD-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    total,
    items: items.map(({ product, quantity }) => ({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity
    }))
  };

  orders = [order, ...orders].slice(0, 10);
  persist();
  window.dispatchEvent(new CustomEvent('orders-updated', { detail: { orders } }));
  return order;
}

export function getOrders() {
  return [...orders];
}

hydrate();
