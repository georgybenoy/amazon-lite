<div align="center">
  <h1>🛒 Amazon Lite — Calm Commerce</h1>
  <p>A minimal, intentional, and highly performant e-commerce frontend experience.</p>
  
  <p>
    <a href="#live-demo"><b>View Live Demo</b></a> •
    <a href="#features"><b>Features</b></a> •
    <a href="#getting-started"><b>Getting Started</b></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  </p>
</div>

---

## 🌟 Overview

**Amazon Lite** is a conceptual redesign of the traditional e-commerce experience, built around the "Calm Commerce" design philosophy. It removes clutter, focuses on intentional purchasing, and provides a soothing, high-performance interface.

Built entirely with **Vanilla JavaScript (ES Modules)** and **Vanilla CSS**. No frameworks, no bundlers, zero dependencies. Just clean, modular, and fast web standards.

![Amazon Lite Preview](https://amazon-lite-five.vercel.app/favicon.ico) *(A minimal, intentional, and highly performant e-commerce frontend experience)*

## 🚀 Live Demo

**[👉 Click here to view the live site](https://amazon-lite-five.vercel.app/)**

## ✨ Features

- **Component-Based Architecture:** Modularized Vanilla JS ES Modules into reusable DOM-generating components and event-driven stores.
- **CSS Design System:** Implementation of the Calm Commerce design using CSS custom properties (`variables.css` + `globals.css`) derived from [DESIGN.md](./DESIGN.md).
- **Live Search, Filtering & Sorting:** Instant search (`/` shortcut), interactive category tiles, dedicated `#/deals` filter, price/rating sorting, and empty-state recovery.
- **Product Quick View & Balanced Catalog:** 12 curated essentials spanning all 5 categories (`Electronics`, `Fashion`, `Home`, `Fitness`, `Lifestyle`) with modal inspection, ratings, and Climate Pledge badges.
- **State Management & Persistence:**
  - 🛒 **Cart & Checkout Store:** Add, remove, update quantities, clear cart, and place local orders with confirmation & order history (`localStorage`).
  - 🌗 **Theme Store:** Light & Dark modes respecting `prefers-color-scheme` without flash of unstyled content (`localStorage`).
  - 👁️ **Focus Mode:** Dims non-essential sections (categories, promo features, help FAB) so users can focus strictly on products.
- **Accessibility & Performance:**
  - Keyboard navigation, `:focus-visible` rings, skip-to-content link, modal/drawer focus traps, and `prefers-reduced-motion` support.
  - Native `loading="lazy"` images, SVG fallbacks, `IntersectionObserver` scroll animations, and CSS skeleton loading states.
- **Responsive Mobile Drawer:** Dedicated mobile navigation and search panel for smaller viewports.

## 🛠️ Tech Stack

- **HTML5:** Semantic landmarks and ARIA accessibility.
- **CSS3:** Custom properties, CSS Grid/Flexbox layouts, fluid responsiveness, and keyframe animations.
- **JavaScript (ES6+):** ES Modules, DOM manipulation, and `CustomEvent`-driven reactivity.
- **Material Symbols & Inter:** Google Fonts via CDN.

## 📁 Project Structure

```text
├── index.html                    # App shell & theme pre-hydration
├── main.js                       # Entry point & hash router bootstrap
├── DESIGN.md                     # Calm Commerce design tokens & spec
├── PROMPT.md                     # Reconstruction prompts used to build the project
└── src/
    ├── assets/                   # Local SVG product illustrations
    ├── components/               # Reusable UI (Navbar, Hero, Grids, Modal, CartDrawer, Toast, Footer)
    ├── data/                     # Product & category datasets
    ├── pages/                    # Route composers (Home.js)
    ├── store/                    # Reactive stores (cart, catalog, orders, theme, focus)
    ├── styles/                   # CSS Design system (variables.css, globals.css)
    └── utils/                    # Helpers (SPA Router, IntersectionObserver)
```

## 💻 Getting Started (Local Development)

Because this project relies on ES Modules (`<script type="module">`), it must be served over `http://` or `https://` (it will not work by simply double-clicking the `index.html` file).

1. **Clone the repository:**
   ```bash
   git clone https://github.com/georgybenoy/amazon-lite.git
   cd amazon-lite
   ```

2. **Run a local web server.** If you have Node.js installed, you can use `npx`:
   ```bash
   npx live-server
   ```
   *(Alternatively, you can use the VS Code "Live Server" extension or Python's `python -m http.server`)*

3. **Open your browser** to `http://127.0.0.1:8080` (or the port provided by your server).

## 🚀 Deployment

This project is deployed on **Vercel** and is a completely static, serverless frontend. Because it utilizes native ES Modules and modern web standards with zero build step, deployments are practically instantaneous.

## 🎨 Design Philosophy (Calm Commerce)

- **Minimalist Aesthetic:** High-quality presentation with generous whitespace.
- **Restrained Color Palette:** Strict adherence to semantic color variables to ensure perfect contrast in both Light and Dark modes.
- **Typography:** Leveraging the "Inter" typeface for a clean, readable rhythm.
- **Soft Geometry:** 12px default corner radius balancing technical precision with approachability.
