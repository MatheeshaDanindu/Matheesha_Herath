# Matheesha Herath — Portfolio

Modular Bento Dashboard + Dark Ops Console portfolio built with zero external runtime dependencies (HTML5, CSS3, ES Modules).

## Features

- **Role Focus Lenses (`Balanced` | `IT Ops` | `Software`):** Dynamically adapts the hero headline, capability highlights, skill-module priority, and project ordering. Supports shareable URL parameters (`?focus=ops` and `?focus=swe`).
- **Project Filter & Spec Drawer:** Filter projects by domain (`Web & Systems`, `Enterprise & Ops`, `Python & HPC`, `Mobile & XR`) and inspect detailed architecture notes.
- **Command Palette (`Ctrl+K` / `⌘K`):** Keyboard-driven navigation across sections, focus views, projects, and contact actions.

## Project Structure

```text
├── index.html          # Main Bento Console layout & modals
├── styles/main.css     # Dark Ops Console & responsive Bento grid styles
├── data/portfolio.js   # Structured CV, skills, projects & credentials data
└── scripts/app.js      # Rendering, role lens, filtering & command palette logic
```

## Local Preview

Because `scripts/app.js` uses ES modules, serve the directory over HTTP:

```bash
npx serve .
# or
python -m http.server 8080
```

## Updating Content

All profile copy, project records, certifications, and links live in `data/portfolio.js`.
