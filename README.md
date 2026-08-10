# Portfolio — Ibikunle Damilola Elizabeth

React + Vite site built from the pink/black mockup (`damilola_portfolio.jpg`),
animated with **GSAP** (ScrollTrigger + Flip) on top of **Lenis** smooth scroll.
All copy comes from `Ibikunle_Damilola_CV_final.pdf`.

## Commands

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # → dist/
npm run preview
```

## Editing content

Everything readable lives in **`src/data/content.js`** — name, contacts,
intro, skills, education, experience, services, socials, marquee words.
No need to open a component to change a word.

## The images

`public/images/`

| file | used by |
| --- | --- |
| `portrait-black.png`, `portrait-pink.png` | original frames, shown inside the coloured bands (Introduction, About) |
| `portrait-black-cut.png`, `portrait-pink-cut.png` | studio backdrop removed, shown on the dark ground (hero) |

The cut-outs are generated, not hand-traced:

```bash
node scripts/cutout.mjs
```

It grows a region from the image border, following the backdrop's gradient
while staying inside a neutral/mid-luminance envelope, then erodes and
feathers the alpha. Re-run it if the source photos change.

## How the hero works

Three layers, bottom to top:

1. the portrait,
2. `PORTFOLIO` in solid pink,
3. the same word again in outline only.

Layers 2 and 3 wear complementary CSS masks whose seam (`--cut-l` / `--cut-r`)
is measured from the photo's real bounding box in `Hero.jsx`, so the letters
turn transparent exactly where they cross her — at any viewport size. The same
routine scales the type so the word spans the column edge to edge.

## Animation map

| where | what |
| --- | --- |
| `hooks/useSmoothScroll.jsx` | Lenis driven by the GSAP ticker; ScrollTrigger updates from Lenis' own scroll event — one rAF loop for the page |
| `components/Preloader.jsx` | counter to 100, then two diagonal panels slice the screen open |
| `components/Hero.jsx` | char-by-char reveal, clip-path entrance, scroll parallax, pointer drift on the whole block |
| `components/DiagonalBand.jsx` | pink diagonal wipes open on entry; the marquee's speed follows scroll velocity |
| `components/Introduction.jsx` | scrubbed seam that turns the black suit into the pink one |
| `components/About.jsx` | frame opens, portrait swaps outfit on hover, rotating seal |
| `components/Timeline.jsx` | the spine draws itself, dots pop in |
| `components/Portfolio.jsx` | GSAP **Flip** for the filter transitions |
| `lib/split.js` | dependency-free char/word splitter feeding every text reveal |

`prefers-reduced-motion` is honoured everywhere: Lenis is not started, and the
reveals are skipped rather than replayed instantly.

## Dev helpers

In dev only, `window.gsap`, `window.ScrollTrigger` and `window.lenis` are
exposed — handy for `gsap.globalTimeline.timeScale(10)` while tuning.
