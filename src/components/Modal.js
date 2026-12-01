/**
 * Shared Calm Modal Component — Calm Commerce
 *
 * Accessible dialog helper with backdrop blur, Escape dismissal,
 * focus trap, and focus restoration.
 */

let overlay = null;
let dialog = null;
let isOpen = false;
let previousFocus = null;

function getFocusable(container) {
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
}

function ensureModalDOM() {
  if (overlay) return;

  overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'calm-modal-overlay';

  dialog = document.createElement('div');
  dialog.className = 'modal-dialog';
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', 'calm-modal-title');

  dialog.innerHTML = `
    <div class="modal-header">
      <h2 class="text-h3" id="calm-modal-title" style="font-size:20px"></h2>
      <button class="icon-btn" id="calm-modal-close" aria-label="Close dialog">
        <span class="material-symbols-outlined">close</span>
      </button>
    </div>
    <div class="modal-body" id="calm-modal-body"></div>
  `;

  overlay.appendChild(dialog);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  dialog.querySelector('#calm-modal-close').addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key === 'Tab') {
      const focusable = getFocusable(dialog);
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
}

/**
 * Open the shared modal with a title and body builder or HTML string.
 * @param {{ title: string, content: string | HTMLElement }} options
 */
export function openModal({ title, content }) {
  ensureModalDOM();
  previousFocus = document.activeElement;

  dialog.querySelector('#calm-modal-title').textContent = title;
  const body = dialog.querySelector('#calm-modal-body');
  body.innerHTML = '';

  if (typeof content === 'string') {
    body.innerHTML = content;
  } else if (content instanceof HTMLElement) {
    body.appendChild(content);
  }

  isOpen = true;
  document.body.style.overflow = 'hidden';

  requestAnimationFrame(() => {
    overlay.classList.add('open');
    const closeBtn = dialog.querySelector('#calm-modal-close');
    if (closeBtn) closeBtn.focus();
  });
}

export function closeModal() {
  if (!isOpen || !overlay) return;
  isOpen = false;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  if (previousFocus && typeof previousFocus.focus === 'function') {
    previousFocus.focus();
  }
}
