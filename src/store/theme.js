/**
 * Theme Store — Calm Commerce
 * 
 * Toggles .dark class on <html> and persists to localStorage.
 * On first visit, respects system preference via prefers-color-scheme.
 */

const STORAGE_KEY = 'calm-commerce-theme';

function getSystemPreference() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function initTheme() {
  const stored = localStorage.getItem(STORAGE_KEY);
  const theme = stored || getSystemPreference();
  applyTheme(theme);
}

export function toggleDarkMode() {
  const next = isDark() ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem(STORAGE_KEY, next);
}

export function isDark() {
  return document.documentElement.classList.contains('dark');
}

function applyTheme(theme) {
  const isDarkTheme = theme === 'dark';
  document.documentElement.classList.toggle('dark', isDarkTheme);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', isDarkTheme ? '#121212' : '#f8f9fa');
  }

  window.dispatchEvent(new CustomEvent('theme-changed', { detail: { theme } }));
}
