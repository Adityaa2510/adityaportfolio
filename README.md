# DevSecOps Portfolio — Local Setup

A Mr. Robot / fsociety-themed portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lenis smooth scrolling.

## Requirements

- Node.js 18+ (Node 20 LTS recommended)
- npm 9+

## Run it locally

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Vite will print a local URL (default `http://localhost:5173`) — open it in your browser.

## Build for production

```bash
npm run build
npm run preview   # serve the production build locally to sanity-check it
```

The optimized static site is output to `dist/`.

## File structure

```
portfolio/
├── index.html                       # HTML entry point
├── package.json                     # dependencies + npm scripts
├── vite.config.js                   # Vite + React plugin config
├── tailwind.config.js               # Tailwind content paths + one custom animation
├── postcss.config.js                # Tailwind/Autoprefixer pipeline
└── src/
    ├── main.jsx                      # React root — mounts <App />
    ├── App.jsx                       # Top-level layout/state, wires everything together
    ├── index.css                     # Tailwind directives
    ├── data/
    │   ├── skills.js                  # SKILLS object
    │   ├── projects.jsx                # PROJECTS array (has JSX icons)
    │   ├── certifications.jsx          # CERTIFICATIONS array (has JSX icons)
    │   └── blogs.js                    # BLOGS array
    ├── hooks/
    │   └── useTypingEffect.js          # Typewriter-effect hook
    └── components/
        ├── Background.jsx               # Fixed ambient gradient/grid backdrop
        ├── LoadingScreen.jsx            # Boot-sequence splash screen
        ├── InteractiveTerminal.jsx      # Draggable terminal + command handling
        ├── CyberCore.jsx                 # 3D rotating hero centerpiece
        ├── NameAnimationBackground.jsx   # Hero's decorative ring/rain animation
        ├── ManifestoPopup.jsx            # Bottom-left "read the blog" prompt
        └── BlogReader.jsx                 # In-app blog post reader view
```

Every file above contains logic lifted directly out of your original single-file `App.jsx` — nothing was rewritten, only relocated and given an `import`/`export`. `App.jsx` itself now just imports these pieces and renders the same JSX tree as before, in the same order.

## The one deviation from your source (documented)

Every line of your original component logic is preserved exactly — split across files, but not rewritten.

The only addition is in `tailwind.config.js`:

```js
theme: {
  extend: {
    animation: {
      'spin-slow': 'spin 6s linear infinite',
    },
  },
},
```

`CyberCore`'s two rotating rings reference a Tailwind class called `animate-spin-slow`. That utility isn't part of Tailwind's defaults — it's not defined anywhere in your component either (your custom `<style>` block only defines `marquee`, `scan`, `cyber-glitch`, and `grid-scroll` keyframes). Without this config addition, `animate-spin-slow` would resolve to nothing and those two rings in the hero's 3D core would simply sit static instead of spinning.

If you'd rather they stay static (or want a different speed), just delete that block from `tailwind.config.js` — `App.jsx` doesn't need to change either way.

## Notes on external dependencies your component loads at runtime

- **Pixel cursors** (`pixel-cursors` package) are loaded as image URLs from `unpkg.com` via the injected `<style>` tag — requires internet access on page load.
- The terminal's `ai [prompt]` command calls the Gemini API directly from the browser with an empty `apiKey` — this will fail as-is unless you supply a valid key in that code (`InteractiveTerminal`, look for `const apiKey = ""`).
- Smooth scrolling is now plain CSS (`html { scroll-behavior: smooth; }` in `App.jsx`'s global styles) — Lenis is no longer used.

## Blog behavior

Clicking "Read Log" on a blog card checks that post's `isMedium` flag (in `src/data/blogs.js`):
- `isMedium: true` → opens `url` in a new tab (external Medium post).
- `isMedium: false` → renders that post's `content` HTML in-app via the `BlogReader` component, without leaving the page.

Currently "Hardening Kubernetes Clusters in 2026" and "The Shift-Left Paradigm in CI/CD" both have `isMedium: false` with inline `content`; "Zero-Trust Architecture: A Practical Guide" still links out to Medium. To add a new in-app post, give it `isMedium: false` and a `content` string of HTML in `src/data/blogs.js`.
