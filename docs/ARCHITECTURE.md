# Architecture — `ray-study-studio-pages`

This document describes the architecture of the public **Ray Study Studio** showcase and invite-only waitlist site hosted at [vupham2k7.github.io/ray-study-studio-pages](https://vupham2k7.github.io/ray-study-studio-pages/).

> **Note:** The Ray Study Studio desktop application source repository is currently private during invite-only beta (`v3.8.5`). This document covers the public showcase site plus the application stack disclosed on that page.

## Showcase Site Architecture

The showcase is a zero-dependency static web application published directly from `main` via GitHub Pages with `.nojekyll`.

```mermaid
flowchart TD
    HTML["index.html"] --> CSS["style.css (Dark &amp; Light CSS Variables)"]
    HTML --> JS["app.js (IIFE Module)"]
    JS --> Theme["Theme Controller (localStorage: ray_landing_theme)"]
    JS --> Tabs["Screenshot Tab Switcher (.tab-btn -> #showcase-img)"]
    JS --> Dialog["Native &lt;dialog id='waitlist-dialog'&gt;"]
    Dialog --> Copy["Clipboard Copy (navigator.clipboard)"]
    Dialog --> IssueURL["Pre-filled GitHub Issues URL"]
    IssueURL --> GH["github.com/vupham2k7/ray-study-studio-pages/issues/new"]
```

### Key Components

1. **Theme Persistence (`app.js`):**
   - Stores preference under `localStorage` key `ray_landing_theme` (defaulting to `"dark"`).
   - Synchronizes `data-theme` on `<html>`, toggles sun/moon inline SVG icons (`#icon-sun`, `#icon-moon`), and updates `<meta name="theme-color">` (`#141415` dark / `#fafafa` light).
2. **Screenshot Tab Switcher (`index.html` + `app.js`):**
   - Uses `role="tablist"` / `role="tab"` buttons carrying `data-src`, `data-alt`, and `data-caption` attributes.
   - Updates `#showcase-img` and `#showcase-caption` without network fetches beyond the asset itself.
3. **Zero-Backend Invite Waitlist (`#waitlist-dialog`):**
   - Uses the native HTML `<dialog>` element (`showModal()` / `close()`), backdrop click dismissal, and `aria-live="polite"` status feedback.
   - No database or serverless form backend is needed: submitting constructs a URL-encoded GitHub Issues link (`issues/new?title=...&body=...`) targeting this repository, with a one-click clipboard copy fallback.

## Publicly Disclosed App Stack (Ray Study Studio)

As documented on the public showcase page:

| Layer | Technology |
| --- | --- |
| Core | Rust + Tauri v2 (`5.5 MB` Windows NSIS installer) |
| Frontend | React 18 + TypeScript + Vite |
| Rendering | Custom Markdown blocks, KaTeX, Mermaid |
| Storage & Runners | Local filesystem, embedded SQLite, Python |
| Platform | Windows 10 / 11 (x64), native Mica & WebView2 |

## Security & Privacy

- Zero third-party analytics, cookies, or tracking scripts.
- No server backend, form endpoint, or API keys stored in this repo.
- External font requests are limited to Google Fonts (`Inter` and `JetBrains Mono`) with `preconnect`.
- Waitlist requests are submitted explicitly by the user through their own GitHub account.
