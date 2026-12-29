# Development Guide — `ray-study-studio-pages`

This guide covers local previewing, updating showcase screenshots and beta metadata, handling waitlist requests, and deploying via GitHub Pages.

## Prerequisites

No build toolchain is required. Use any local static HTTP server:

- **Python 3** (`python -m http.server`)
- **Node.js** (`npx serve .`)
- **VS Code Live Server**

## Environment Variables

This repository uses **no environment variables**, tokens, or backend configuration.

## Local Preview

```powershell
git clone https://github.com/vupham2k7/ray-study-studio-pages.git
cd ray-study-studio-pages

# Serve locally on port 8080
python -m http.server 8080
```

Visit `http://localhost:8080` and check:
1. Theme toggle switches between dark and light and persists after refresh.
2. All 4 screenshot tabs (`Home (Dark)`, `Home (Light)`, `Courses`, `Lesson Reader`) load cleanly with accurate captions.
3. Clicking **Request Invite** opens the native `<dialog>`, **Copy Request** copies formatted text, and **Open on GitHub** generates a valid pre-filled `issues/new` URL.

## Common Maintenance Tasks

### Updating Screenshots

Replace the PNG assets inside `assets/`:
- `assets/screen-home-dark.png`
- `assets/screen-home-light.png`
- `assets/screen-courses-dark.png`
- `assets/screen-reader-dark.png`

If dimensions change from `2880 × 1800`, update `width` and `height` on `#showcase-img` in `index.html`.

### Updating Beta Version

When a new beta version ships, update the version string (currently `v3.8.5`) in:
1. `index.html` (`.meta-line` in the hero section)
2. `README.md` (Status badge and Overview)
3. `docs/ARCHITECTURE.md` (beta note)

### Deployment

GitHub Pages deploys directly from `main` root (`/`) with `.nojekyll` enabled:

```powershell
git add index.html style.css app.js assets/ README.md docs/
git commit -m "chore: update showcase"
git push origin main
```

Updates publish to `https://vupham2k7.github.io/ray-study-studio-pages/` within 1–2 minutes.
