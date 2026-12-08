# Matheesha Herath — Portfolio

Modular Bento Dashboard + Dark Ops Console portfolio built with zero external runtime dependencies (HTML5, CSS3, ES Modules, Canvas, SVG).

## Features

- **Role Focus Lenses (`Balanced` | `IT Ops` | `Software`):** Dynamically adapts the hero headline, capability highlights, flagship system callouts, domain radar accent, skill-module priority, and project ordering. Supports shareable URL parameters (`?focus=ops` and `?focus=swe`).
- **5-Axis Domain Coverage Radar:** High-DPI `<canvas>` visualization computed directly from project domain counts.
- **Flagship Architecture Blueprints:** Interactive system cards and modal spec sheets featuring data-flow architecture diagrams.
- **Interactive Capability Matrix & Search:** Click any technology chip or type in the search bar to filter matching projects in real time.
- **Video & Motion Showcase:** Dedicated filter tab with thumbnail previews and responsive 16:9 / 9:16 YouTube embeds.
- **Interactive Ops Console & Command Palette (`Ctrl+K` / `⌘K`):** Built-in shell widget and keyboard palette for quick navigation and inspections.

## Project Structure

```text
├── index.html          # Main Bento Console layout, mobile nav & modals
├── styles/main.css     # Dark Ops Console, spotlights, diagrams & Bento styles
├── data/portfolio.js   # Structured CV, skills, architectures & video records
└── scripts/
    ├── app.js          # Rendering, role lens, search, skill filters & palette
    └── visuals.js      # Architecture flow diagrams, domain radar & CLI terminal
```

## Local Preview

Because `scripts/app.js` uses ES modules, serve the directory over HTTP:

```bash
npx serve .
# or
python -m http.server 8080
```
