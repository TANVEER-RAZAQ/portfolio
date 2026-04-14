# Frontend Documentation

## Overview
The frontend of the **Tanveer Razaq Portfolio & Kinetic Five Agency Website** is a static, high‑performance web application built with vanilla HTML, CSS, and JavaScript. It follows a modern, editorial‑style design system that emphasizes dark‑mode aesthetics, premium accent colors, and micro‑animations.

## Technology Stack
- **HTML5** – Semantic markup, SEO‑friendly meta tags.
- **CSS3** – Custom design system using CSS variables, responsive grid, glass‑morphism, and dark‑mode static styling.
- **JavaScript (ES6)** – Interaction logic for smooth scrolling, CTA handling, and optional dark‑mode toggle.
- **Google Fonts** – Inter (or Montserrat) for typography.
- **Optional Dev Server** – Vite (only for local development, not required for production).

## File Structure
```
team-meditracker/meditracker/
│   index.html          # Main page with all sections
│   style.css           # Global styles, design tokens, layout
│   script.js           # UI interactions (scroll, CTA, toggle)
│
├─ assets/               # Images, icons, fonts
│   ├─ hero.jpg
│   ├─ meditracker.png
│   └─ moon.png
│
└─ contact/              # Email form handling (Formspree if used)
```

## Key Components
| Component | Description | Implementation Details |
|-----------|-------------|------------------------|
| **Hero** | Full‑viewport headline with two CTA buttons. | Uses CSS Flexbox, `background: var(--bg-dark)`, fade‑in animation via `@keyframes`. |
| **About / Kinetic Advantage** | Two‑column layout with grayscale portrait and red accent block. | CSS Grid, `object-fit: cover`, responsive breakpoints. |
| **Featured Projects** | Magazine‑style case‑study cards for MediTracker and MOON. | Lazy‑loaded images (`loading="lazy"`), SVG tech icons, hover lift effect. |
| **Contact Section** | Email form, GitHub/LinkedIn/WhatsApp links. | Simple `mailto:` or Formspree action, ARIA labels, keyboard‑focusable. |
| **Micro‑animations** | Fade‑in, button hover scale, smooth scroll. | JavaScript `scrollIntoView({behavior:'smooth'})`, CSS `transition`. |

## Responsiveness
- **Breakpoints**: 
  - Mobile: ≤ 768 px – single‑column stacked layout.
  - Tablet: 769‑1024 px – two‑column grid where appropriate.
  - Desktop: > 1024 px – full editorial spread with asymmetric grids.
- Uses `@media` queries and CSS custom properties to adjust spacing and typography.

## Accessibility
- All interactive elements are keyboard‑focusable (`tabindex` where needed).
- `aria-label` attributes on CTA buttons and form fields.
- Contrast ratios meet WCAG AA (dark background `#111111` with white text, accent red meets contrast).
- Semantic HTML5 elements (`<header>`, `<section>`, `<article>`, `<footer>`).

## Performance Optimizations
- Critical CSS inlined for above‑the‑fold content.
- Images are optimized and served with `loading="lazy"`.
- No external JavaScript libraries – minimal bundle size (~20 KB gzipped).
- Optional Vite dev server for hot‑module reloading during development.

---
*This document serves as the frontend reference for developers, designers, and reviewers.*
