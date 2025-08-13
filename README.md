# Hashira Web Design — Frontend Handover

This bundle is ready for backend integration. Keep things simple.

## Pages
- `home.html` — Landing page
- `about.html` — About
- `services.html` — Services list
- `contact.html` — Contact form
- `404.html` — Not found page

Shared assets:
- `style.css`
- `main.js`
- `favicon.ico`, `apple-touch-icon.png`

## JavaScript behavior (main.js)
- Active nav highlight, smooth hash scrolling
- Header shadow on scroll
- Back-to-top button
- Reveal animations
- Mobile menu (under 860px)
- Services filter (auto-categorizes by title) — only runs on `services.html` if `body` has `class="services-page"`
- Contact form helper: validation + draft autosave + simple submit

## Contact form contract (backend)
The frontend submits `POST` to `submit_form.php` (configurable by changing the `action` attribute).

**Fields**:
- `name` — string
- `email` — string, must be a valid email format
- `message` — string, at least 10 characters

**Response (JSON)**:
- Success: `{ "ok": true }`
- Failure: `{ "ok": false, "error": "message" }`

A basic PHP stub is included at `submit_form.php`. Replace with your real handler.
