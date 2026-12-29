<div align="center">

# Ray Study Studio

**Public showcase &amp; invite-only beta waitlist for a local-first Windows study studio built with Rust and Tauri v2.**

[![Live Showcase](https://img.shields.io/badge/live-vupham2k7.github.io%2Fray--study--studio--pages-141415?style=flat-square&logo=githubpages&logoColor=white)](https://vupham2k7.github.io/ray-study-studio-pages/)
[![Status](https://img.shields.io/badge/beta-invite--only%20(v3.8.5)-3b82f6?style=flat-square)](https://github.com/vupham2k7/ray-study-studio-pages/issues/new)
[![Core](https://img.shields.io/badge/Rust-Tauri%20v2-CE422B?style=flat-square&logo=rust&logoColor=white)](https://tauri.app/)
[![Frontend](https://img.shields.io/badge/React-18%20%2B%20TypeScript-3178C6?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Platform](https://img.shields.io/badge/Windows-10%20%7C%2011%20(x64)-0078D4?style=flat-square&logo=windows&logoColor=white)](https://vupham2k7.github.io/ray-study-studio-pages/)

[Overview](#overview) • [Visual Showcase](#visual-showcase) • [App Highlights](#app-highlights) • [Showcase Architecture](#showcase-architecture) • [Private Beta Access](#private-beta-access) • [Local Preview](#local-preview) • [Documentation](#documentation)

</div>

---

## Overview

**Ray Study Studio** is a local-first study workspace for Windows that keeps Markdown lessons, KaTeX math, Mermaid diagrams, spaced-repetition flashcards, quizzes, and local Python/SQL runners inside a single **5.5 MB** Rust + Tauri v2 desktop installer.

This repository hosts the **public landing page and invite-only waitlist** while the application source repository remains private during beta testing.

- **Live showcase:** [vupham2k7.github.io/ray-study-studio-pages](https://vupham2k7.github.io/ray-study-studio-pages/)
- **Current beta:** `v3.8.5` (Windows 10 / 11 x64, signed per-user NSIS package)

---

## Visual Showcase

<table>
  <tr>
    <td colspan="2" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/screen-home-dark.png" />
        <source media="(prefers-color-scheme: light)" srcset="assets/screen-home-light.png" />
        <img alt="Ray Study Studio home workspace" src="assets/screen-home-dark.png" width="760" />
      </picture>
      <br /><sub><strong>Home Workspace</strong> — Lessons, due flashcards, tasks &amp; recent documents (auto dark/light)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img alt="Ray Study Studio courses grid in dark mode" src="assets/screen-courses-dark.png" width="420" />
      <br /><sub><strong>Courses Grid</strong> — Local lesson folders by category, topic &amp; weekly edition</sub>
    </td>
    <td width="50%" align="center">
      <img alt="Ray Study Studio lesson reader showing KaTeX math" src="assets/screen-reader-dark.png" width="420" />
      <br /><sub><strong>Lesson Reader</strong> — KaTeX math, focus tools, quizzes &amp; flashcards</sub>
    </td>
  </tr>
</table>

---

## App Highlights

| Area | Details |
| --- | --- |
| **Local Markdown & Courses** | Mount any local folder as a course or workspace; plain Markdown, JSON, and media on disk with zero cloud lock-in |
| **Flashcards & Quizzes** | Cross-chapter spaced repetition, keyboard-driven review (`1`–`4` ratings), and lesson quizzes stored alongside notes |
| **Python & SQL Runners** | Run embedded SQLite queries and Python snippets directly inside lessons, alongside KaTeX math and Mermaid diagrams |
| **Compact Native Shell** | Rust + Tauri v2 (`5.5 MB` Windows NSIS installer) using native Mica and WebView2 with no Electron server overhead |

### App Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl` + `K` | Global search |
| `Space` | Flip flashcard |
| `1` `2` `3` `4` | Rate card (Again to Easy) |
| `Left` / `Right` | Previous / next card or quiz item |
| `Enter` | Check answer or advance |

---

## Showcase Architecture

This repository is a zero-build static site served directly via GitHub Pages (`.nojekyll`):

```mermaid
flowchart LR
    Visitor["Visitor Browser"] --> Pages["GitHub Pages (.nojekyll)"]
    Pages --> HTML["index.html (Showcase Shell + Waitlist &lt;dialog&gt;)"]
    HTML --> CSS["style.css (Dark/Light Tokens &amp; Layout)"]
    HTML --> JS["app.js (Theme Toggle, Tabs &amp; Waitlist Builder)"]
    JS --> Store["localStorage (ray_landing_theme)"]
    JS --> Assets["assets/screen-*.png"]
    JS -->|"Pre-filled title &amp; body URL"| Issues["GitHub Issues (Invite Waitlist)"]
```

### Project Structure

```text
ray-study-studio-pages/
├── .nojekyll                   # Disables Jekyll processing on GitHub Pages
├── index.html                  # Landing page, screenshot tabs & waitlist modal
├── style.css                   # Theme tokens, layout & responsive styles
├── app.js                      # Theme persistence, tab switcher & issue URL builder
├── assets/
│   ├── screen-home-dark.png    # Home workspace (dark)
│   ├── screen-home-light.png   # Home workspace (light)
│   ├── screen-courses-dark.png # Courses grid (dark)
│   └── screen-reader-dark.png  # Lesson reader (dark)
└── docs/
    ├── ARCHITECTURE.md         # Showcase architecture & public app stack summary
    └── DEVELOPMENT.md          # Local preview, screenshot updates & Pages deployment
```

---

## Private Beta Access

1. **Star** this repository to follow release updates.
2. **Request an invite** by clicking **Request Invite** on the [live showcase](https://vupham2k7.github.io/ray-study-studio-pages/) or opening a [Waitlist Issue](https://github.com/vupham2k7/ray-study-studio-pages/issues/new).

---

## Local Preview

No build step or package installation is required:

```powershell
git clone https://github.com/vupham2k7/ray-study-studio-pages.git
cd ray-study-studio-pages
python -m http.server 8080
```

Open `http://localhost:8080` in your browser.

---

## Documentation

| Document | Contents |
| --- | --- |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Static showcase design, waitlist `<dialog>` flow, and publicly disclosed Ray Study Studio stack |
| [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md) | Local preview, updating screenshots/beta version, waitlist handling, and GitHub Pages deployment |
