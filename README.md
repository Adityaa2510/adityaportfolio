# DevSecOps Portfolio — Local Setup

A Mr. Robot / fsociety-themed portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

**Want to add or edit a project or blog post?** See [`CONTENT_GUIDE.md`](./CONTENT_GUIDE.md) — copy-paste templates, no need to touch component code.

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
├── public/                          # Static assets served as-is (leading-slash paths)
│   ├── i_want_a_matrix_theme.mp4     # Loading screen video
│   ├── image_df0e8f.png              # WANTED stamp overlay (About section)
│   ├── image_df0e8f.jpeg             # (unused duplicate/alt of the above)
│   └── trivy-security-workflow-diagram.svg  # Diagram embedded in a blog post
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
    │   ├── useTypingEffect.js          # Typewriter-effect hook
    │   └── useCyberDrone.js            # Web Audio ambient sound synthesizer
    └── components/
        ├── Background.jsx               # Transparent grid/scanline texture overlay
        ├── ThreeDBackground.jsx         # Three.js animated grid/particle 3D scene
        ├── LoadingScreen.jsx            # Video-based hardware-monitor boot sequence
        ├── ModernCyberBackground.jsx     # CSS grid + pulsing-dot backdrop for the loader
        ├── InteractiveTerminal.jsx      # Draggable terminal + command handling
        ├── CyberCore.jsx                 # 3D rotating hero centerpiece
        ├── NameAnimationBackground.jsx   # Hero's decorative ring/rain animation
        ├── LokiName.jsx                   # Glitching operator-name text effect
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
- The terminal's `ai [prompt]` command calls the Gemini API (`gemini-1.5-flash`) directly from the browser with an empty `apiKey` — this will fail as-is unless you supply a valid key in that code (`InteractiveTerminal`, look for `const apiKey = ""`).
- Smooth scrolling is plain CSS (`html { scroll-behavior: auto; }` in `App.jsx`'s global styles) — Lenis is no longer used, and native smooth-scroll is currently turned off (`auto` rather than `smooth`).

## Loading screen video

`LoadingScreen` shows a "Start Experience" button first — clicking it reveals a video (`i_want_a_matrix_theme.mp4`) playing inside an animated "hardware monitor" frame.

The video, WANTED-stamp image, and blog diagram SVG are now included and live in `public/`, referenced with a leading slash (e.g. `src="/i_want_a_matrix_theme.mp4"`) — that's required for Vite to serve them correctly. If you swap in your own file, put it in `public/` and reference it the same way.

That first "Start Experience" click is what lets the video play — browsers block video playback in some cases without a user gesture, and this also doubles as an intentional "enter the site" moment. A "[ Skip Sequence ]" button appears once the monitor is showing, and `onError`/failed-play both fall back to `onComplete` automatically, so the site still loads fine even if a video file goes missing.

## Identity card image

The About section's operator photo (`src/App.jsx`, inside the Identity Card) has two image dependencies:
- A DiceBear avatar fetched from `https://api.dicebear.com/7.x/adventurer/svg?seed=Ravi&backgroundColor=121414` — works out of the box, no setup needed (just requires internet access at runtime). Change the `seed=` value for a different generated avatar.
- A "WANTED" stamp overlay that appears on hover (`public/image_df0e8f.png`) — included and referenced as `/image_df0e8f.png`.

## Ambient background & sound

- **`ThreeDBackground`** (`src/components/ThreeDBackground.jsx`) loads Three.js from a CDN and renders an animated 3D grid + wireframe core + floating particles behind the whole site. It's layered so `Background`'s grid/scanline texture sits on top of it, both beneath the actual page content.
- **`useCyberDrone`** (`src/hooks/useCyberDrone.js`) is a Web Audio API hook that synthesizes a low ambient hum (sub-bass drone + filtered noise) — no audio file needed. It's wired up in `App.jsx` and only runs once loading finishes and the **SND** toggle in the navbar is switched on (it defaults to on). It explicitly resumes the audio context on start (and again on the next click/keypress as a fallback) — browsers create a new `AudioContext` in a suspended, silent state by default unless it's resumed after a user gesture, which otherwise would make the drone run with no audible sound. Toggling the sound off or navigating away tears the audio context down cleanly. The volume is intentionally subtle (very low gain) for an ambient effect — if it still seems too quiet, raise `masterGain.gain.value` in that file.

## Blog behavior

Clicking "Read Log" on a blog card checks that post's `isMedium` flag (in `src/data/blogs.js`):
- `isMedium: true` → opens `url` in a new tab (external Medium post).
- `isMedium: false` → renders that post's `content` HTML in-app via the `BlogReader` component, without leaving the page.

Currently "Hardening Kubernetes Clusters in 2026" and "The Shift-Left Paradigm in CI/CD" both have `isMedium: false` with inline `content`; "Zero-Trust Architecture: A Practical Guide" still links out to Medium. To add a new in-app post, give it `isMedium: false` and a `content` string of HTML in `src/data/blogs.js`.

The "Read Log" popup that appears near the end of the page (`ManifestoPopup`) is a simple scroll-triggered prompt — it reappears every time you scroll past 95% of the page, since it no longer tracks whether you've dismissed it.
