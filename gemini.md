# Gemini Project Overview

**Project Name**: Tanveer Razaq Portfolio & Kinetic Five Agency Website
**Repository**: `team-meditracker/meditracker`
**Domain**: Personal portfolio / agency showcase

## Vision
Create a premium, dark‑mode personal portfolio that positions Tanveer Razaq as the founder of **Kinetic Five**. The site must combine a striking editorial design with modern web technologies, delivering a high‑impact first impression and smooth interactions.

## Core Features
- Dark‑mode static theme with premium accent (Ochre `#D4AF37`).
- Hero section with headline, sub‑headline, and CTA buttons.
- About / "Kinetic" advantage section.
- Featured projects (MediTracker & MOON) displayed as magazine‑style case studies.
- Trust signals (GitHub, LinkedIn, WhatsApp).
- Email contact form (mailto or Formspree).
- Responsive layout across desktop, tablet, and mobile.
- Micro‑animations and smooth scroll.

## Technology Stack
- **HTML5** – Semantic markup, SEO meta tags.
- **CSS3** – Custom design system, CSS variables, responsive grid, glass‑morphism.
- **JavaScript (ES6)** – Interaction logic, smooth scrolling, CTA handling.
- **Google Fonts** – Inter (or Montserrat) for typography.
- **Optional** – Vite dev server for local development, Formspree for email handling.

## Architecture Overview
```
team-meditracker/meditracker/
│   index.html          # Main page
│   style.css           # Global styles & design system
│   script.js           # UI interactions
│
├─ assets/               # Images, icons, fonts
│   ├─ hero.jpg
│   ├─ meditracker.png
│   └─ moon.png
│
└─ contact/              # Email form handling (Formspree endpoint if used)
```

## Non‑Functional Requirements
- **Performance** – Lighthouse > 90 for Performance, Accessibility, Best Practices.
- **Accessibility** – Keyboard navigation, ARIA labels, sufficient color contrast.
- **Scalability** – Easy to add new projects or sections.
- **Maintainability** – Clear CSS naming conventions, modular JS.

---
*This document provides a high‑level overview for developers and stakeholders.*
