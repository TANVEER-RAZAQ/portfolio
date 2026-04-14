# Backend Documentation

## Overview
The **Tanveer Razaq Portfolio & Kinetic Five Agency Website** is primarily a static front‑end application. The backend responsibilities are limited to handling the contact form submissions and, optionally, serving static assets during development. All backend interactions are designed to be lightweight, secure, and easy to maintain.

## Technology Stack
- **Form Handling** – Formspree (server‑less) for email submissions, or a simple `mailto:` fallback.
- **Static Asset Server** – Optional Vite dev server (`npm run dev`) for local development; production can be served via any static file host (GitHub Pages, Netlify, Vercel, etc.).
- **Optional Backend (Future)** – Node.js/Express or serverless functions (e.g., Netlify Functions) for custom API endpoints, analytics, or advanced contact handling.

## File Structure
```
team-meditracker/meditracker/
│   index.html          # Main page (static)
│   style.css           # CSS (static)
│   script.js           # Front‑end JS (static)
│
├─ assets/               # Images, icons, fonts (static)
│   ├─ hero.jpg
│   ├─ meditracker.png
│   └─ moon.png
│
└─ contact/              # Email form handling
    │   formspree.html  # Optional wrapper for Formspree integration
    │   thankyou.html   # Simple thank‑you page after submission
    └─ .env.example    # Example env file if using a custom backend (e.g., SENDGRID API key)
```

## Contact Form Implementation
### Option 1 – `mailto:` (Zero‑backend)
```html
<form action="mailto:tanveer@example.com" method="POST" enctype="text/plain">
    <input type="text" name="name" placeholder="Your Name" required>
    <input type="email" name="email" placeholder="Your Email" required>
    <textarea name="message" placeholder="Your Message" required></textarea>
    <button type="submit">Send</button>
</form>
```
- Opens the user’s default email client with a pre‑filled email.
- No server‑side processing required.

### Option 2 – Formspree (Server‑less)
1. Create a Formspree form endpoint (e.g., `https://formspree.io/f/yourFormId`).
2. Use the following HTML:
```html
<form action="https://formspree.io/f/yourFormId" method="POST">
    <input type="text" name="name" placeholder="Your Name" required>
    <input type="email" name="email" placeholder="Your Email" required>
    <textarea name="message" placeholder="Your Message" required></textarea>
    <button type="submit">Send</button>
    <input type="hidden" name="_next" value="/contact/thankyou.html">
</form>
```
- Formspree forwards the submission to the configured email address.
- A simple thank‑you page (`thankyou.html`) can be displayed after successful submission.

### Option 3 – Custom Backend (Future‑Proof)
If you later need more control (e.g., CAPTCHA, database storage, analytics), you can add a lightweight Node.js/Express server:
```js
const express = require('express');
const nodemailer = require('nodemailer');
const app = express();
app.use(express.json());
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  // Validate, send email via SendGrid/Nodemailer, etc.
  res.json({ status: 'ok' });
});
app.listen(3000, () => console.log('Backend running'));
```
- Deploy to a serverless platform (Vercel, Netlify Functions) for zero‑maintenance hosting.

## Security & Privacy
- **No Sensitive Data** is stored on the client; only email content is transmitted.
- When using Formspree or a custom backend, ensure HTTPS is enforced.
- If a custom backend is added, sanitize inputs to prevent injection attacks.

## Deployment
- **Static Hosting** – Upload the `team-meditracker/meditracker` folder to any static host (GitHub Pages, Netlify, Vercel). The contact form will work out‑of‑the‑box with Formspree or `mailto:`.
- **Backend Hosting** – If a custom backend is implemented, deploy the server code separately and configure the front‑end form `action` URL accordingly.

---
*This backend documentation provides guidance for the current static implementation and outlines a path for future enhancements.*
