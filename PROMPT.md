# Build Prompts — Amazon Lite (Calm Commerce)

This document reconstructs and preserves the complete prompts that produce the **Amazon Lite — Calm Commerce** web application, matching the design specification ([DESIGN.md](./DESIGN.md)), initial visual prototype ([code.html](./code.html), [screen.png](./screen.png)), modular Vanilla JS architecture, and final polished build.

---

## 1. Master Build Prompt (Full-Project Reproduction)

Use this prompt to generate or reproduce the entire project from scratch:

```text
Build "Amazon Lite — Calm Commerce", a minimalist, high-performance e-commerce web application built entirely with zero-dependency Vanilla HTML5, CSS3 (CSS Custom Properties), and modular ES6+ JavaScript (ES Modules, no frameworks, no bundlers, no build step).

### 1. Design Philosophy & Visual System
- Follow a "Calm Commerce" aesthetic inspired by Stripe's utility and Apple's restraint: generous whitespace, calm editorial hierarchy, soft geometry (12px–24px radii), and tonal layering without marketplace clutter.
- Typography: Use Google Fonts "Inter" (weights 400–800) with a clear scale (h1: 40px, h2: 30px, h3: 24px, body-lg: 18px, body-md: 16px, body-sm: 14px, label-caps: 12px uppercase, button: 15px) and Google Material Symbols Outlined for icons.
- Color System (Light & Dark Modes):
  - Light surface canvas `#f8f9fa`, elevated card surface `#ffffff`, inset containers `#f3f4f5` / `#e7e8e9`, dark ink `#191c1d`, secondary `#575e70`.
  - Dark mode (`html.dark`) with `#121212` background, `#1a1a1a` cards, `#e4e4e4` text, and proper high-contrast inverse colors on buttons and FABs.
  - Reserve Amazon Orange (`#ff9900` / `--color-primary-container`) strictly for primary conversion actions ("Explore All", "Add to Cart" confirmation, "Checkout", active badges/indicators).
- Document all design tokens in `DESIGN.md` and mirror every token into `src/styles/variables.css`, imported by `src/styles/globals.css`.

### 2. Project Architecture
Organize the codebase cleanly with separation of concerns:
- `index.html`: App shell with SEO meta tags, SVG data-URI favicon, skip-to-content accessibility link, FOUC-preventing inline dark mode initializer, initial loading skeleton, and `<script type="module" src="./main.js">`.
- `main.js`: Initializes theme, mounts persistent navbar, registers hash routes (`/` and `/deals`), and boots the SPA router.
- `src/data/categories.js` & `src/data/products.js`: 5 curated categories (`Electronics`, `Fashion`, `Home`, `Fitness`, `Lifestyle`) and 12 curated products across all 5 categories with id, name, category, price, rating, ecoFriendly flag, description, image (with SVG fallback), and optional badge (`bestseller`, `limited`, `toprated`, `hot`, `trending`).
- `src/store/`: Reactive module-scoped stores using `CustomEvent` dispatching and `localStorage` persistence:
  - `cart.js` (`calm-commerce-cart`): add, remove, update quantity (clamped 1–99), get count/total, clear, safe JSON hydration.
  - `catalog.js`: search query, active category filter, deals-only toggle, sort order (`featured`, `price-asc`, `price-desc`, `rating-desc`), reset filters.
  - `orders.js` (`calm-commerce-orders`): create and list local orders on checkout.
  - `theme.js` (`calm-commerce-theme`): Light/Dark mode toggle respecting `prefers-color-scheme` and updating `<meta name="theme-color">`.
  - `focus.js`: Focus Mode toggle adding `.focus-mode-active` on `<body>` to dim `.focus-suppress` distractions.
- `src/utils/`:
  - `router.js`: Lightweight hash-based SPA router (`addRoute`, `navigate`, `initRouter`).
  - `observer.js`: `IntersectionObserver` scroll-reveal helper for `.animate-on-scroll` elements with graceful fallback.
- `src/components/`:
  - `Navbar.js`: Sticky frosted-glass header that shrinks on scroll (`> 50px`), brand reset link, Categories & Deals links, Focus Mode toggle, live search input with `/` keyboard shortcut, clear button, Dark Mode toggle, Account & Orders modal button, live animated Cart badge, and a responsive mobile menu drawer with synced mobile search.
  - `Hero.js`: Full-width hero banner ("Summer Collections — Intentional Living. Simple Choices.") with gradient overlay and working "Explore All" CTA scrolling smoothly to the catalog.
  - `CategoryGrid.js` & `CategoryCard.js`: 5-column responsive category tiles that toggle category filtering and sync active state with the catalog store.
  - `ProductGrid.js` & `ProductCard.js`: Initial CSS shimmer skeleton state transitioning into a balanced 4-column desktop grid (2-column tablet, 1-column mobile), filter pills (`All`, `Deals`, plus categories), sort dropdown, result counter, empty state with reset CTA, card hover zoom, rating + Climate Pledge eco tag, Quick View product modal on image/title click, and Add to Cart with toast + micro-animation.
  - `CartDrawer.js`: Slide-out right drawer with backdrop blur, quantity controls, item removal, clear cart, carbon-neutral shipping line, live subtotal, interactive Checkout flow with Order Confirmation view, Escape key closing, full Tab focus trap, and focus restoration.
  - `FeatureSection.js`: 3-card Bento grid ("Sustainability first. Always." with interactive commitment modal, "Fast as Light", and an always-dark "Safe Passage" card) with its own `IntersectionObserver`.
  - `Modal.js`: Reusable accessible modal dialog with focus trap, Escape/backdrop dismissal, and focus restoration.
  - `Toast.js`: Auto-dismissing (3s) bottom-center toast notifications with `aria-live="polite"`.
  - `Footer.js`: Minimal footer with dynamic year and interactive modals for Accessibility, Privacy Policy, and Sustainability.
- `src/pages/Home.js`: Composes Hero, CategoryGrid, ProductGrid, FeatureSection, Footer, and a Help & Keyboard Shortcuts Floating Action Button.

### 3. Accessibility & Polish Requirements
- Full keyboard accessibility (`:focus-visible` outlines, `aria-pressed`, `aria-expanded`, `role="dialog"`, `aria-modal="true"`, focus traps in drawer/modals).
- Respect `@media (prefers-reduced-motion: reduce)`.
- Clean `README.md` with project overview, structure, features, and local HTTP server instructions.
```

---

## 2. Stage-by-Stage Prompt Reconstruction

If the project was built iteratively across multiple prompts (UI generation → architecture refactor → final polish), these three prompts correspond directly to the artifacts in this repository:

### Stage 1 — UI Design System & Visual Prototype (`DESIGN.md`, `code.html`, `screen.png`)
```text
Design a minimalist e-commerce storefront called "Amazon Lite" around a "Calm Commerce" philosophy (inspired by Stripe and Apple).
- Define a full design system in DESIGN.md with Inter typography, 4px spacing scale, 12px/24px soft-square corners, tonal surface layers, and Amazon Orange (#ff9900) reserved exclusively for primary CTAs and key badges.
- Create a single-file responsive prototype (code.html) featuring:
  1. Sticky frosted-glass navbar with Categories, Deals, Focus Mode toggle (which dims non-essential UI), search bar ("Search with intent..."), dark mode, account, and cart badge.
  2. Full-width hero banner ("Summer Collections — Intentional Living. Simple Choices.") with an "Explore All" CTA.
  3. 5-column Curated Categories row (Electronics, Fashion, Home, Fitness, Lifestyle).
  4. 4-column "Essentials for You" product grid with 4:5 aspect-ratio cards, subtle status badges, and full-width dark "Add to Cart" buttons.
  5. 3-card Bento features section ("Sustainability first. Always.", "Fast as Light", and dark "Safe Passage" card).
  6. Minimal footer and floating Help button.
```

### Stage 2 — Modular Vanilla JS & CSS Refactor (`src/`, `index.html`, `main.js`, `README.md`)
```text
Convert the static Tailwind prototype (code.html) into a clean, zero-dependency Vanilla JavaScript (ES Modules) + Vanilla CSS SPA with no bundler:
- Extract all tokens from DESIGN.md into src/styles/variables.css (including full html.dark overrides) and build component/layout styles in src/styles/globals.css.
- Modularize UI into src/components/ (Navbar, Hero, CategoryGrid, CategoryCard, ProductGrid, ProductCard, FeatureSection, CartDrawer, Toast, Footer), data into src/data/, state into src/store/ (cart, theme, focus with localStorage persistence and CustomEvent updates), and helpers into src/utils/ (hash router and IntersectionObserver scroll animations).
- Add CSS skeleton shimmer cards before hydrating the product grid, lazy-loaded images, slide-out cart drawer, toast notifications, and a comprehensive README.md.
```

### Stage 3 — Interactive Completeness & Production Polish
```text
Repolish the entire codebase and fix visual, UX, and functional gaps:
- Fix dark mode contrast bugs on .btn-cart and .fab so text/icons use inverse surface tokens instead of hardcoded white, prevent dark-mode flash on initial load, and initialize the navbar theme icon from current theme state.
- Wire all interactive controls end-to-end: live search across desktop and mobile (with '/' keyboard shortcut and clear button), category tile filtering, '#/deals' routing, sort controls (Featured, Price low/high, Top Rated), Product Quick View modal, cart checkout flow saving local order history to the Account modal, and interactive modals for Hero CTA, Sustainability Commitment, Help FAB, and Footer links.
- Balance the product catalog to 12 items covering all 5 categories (3 full rows of 4 on desktop) with local SVG assets for Fitness and Lifestyle, add SVG image fallbacks, implement real focus traps in CartDrawer and Modal, add a mobile navigation drawer, and support prefers-reduced-motion.
```
