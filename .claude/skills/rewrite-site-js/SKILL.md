---
name: rewrite-site-js
description: Rebuild what the original site's JavaScript does (its readable copies are in .livery-build/handoff/original/; none of it runs here) as this project's own React client components, one script at a time, each checked against the live site. Use when asked to build or finish the site, add its animations, scroll effects, menus, sliders or hover states, or make a section behave like the original.
---

# Rebuilding the site's JavaScript as React

This project is https://guillermolasso.ec/ converted to Next.js and Tailwind. The markup and the
CSS are here and the page already looks like the original **when nothing moves**.
None of the site's JavaScript runs: every loader, text reveal, scroll effect,
menu, slider, cursor and hover state that needs code is missing until it is
rebuilt here, as the project's own code.

The site has 19 scripts of its own (6 touch elements on the page; libraries they use: jQuery, Swiper).

## What you have

- [inventory.md](inventory.md): every script, in the order to rebuild them: what
  it looks up and switches, its events and timers, the libraries it uses, and the
  project files with its elements. **Keep its Status column current.**
- `.livery-build/handoff/original/`: the scripts, made readable (unminified, obfuscated
  strings decoded; the variable names are still the minifier's). Read these for
  the exact values: selectors, durations, easings, delays, staggers, breakpoints,
  thresholds, ScrollTrigger start/end/scrub/pin.
- `.livery-build/handoff/pages/` (or `.livery-build/handoff/original/page.html`): each page's
  HTML exactly as the site sends it, before any script runs. Compare it with the
  live DOM to see what the scripts add (wrappers around split text, clones in a
  marquee, a cursor element, inline styles they set first).
- `.livery-build/site/`: the scan, every HTML, CSS, JS and JSON file the page loads, as
  the site sent it (URLs on their original hosts), libraries included.
  `.livery-build/site/assets.json` lists every file with its URL and size, media too.
  Use it to find a library's version or the CSS a script relies on.
- `.livery-build/recordings/`: what the live page does, **measured** in Chrome:
  0 moving elements, 0 GSAP tweens and timelines with their
  exact settings, 0 Web Animations, 1 hover and click states. Where the
  code and a recording seem to disagree, the recording is what the visitor sees:
  match it. Its README explains each file.
- The live site: https://guillermolasso.ec/. It is the reference; when in doubt, look at it.

## Where the code goes

```
app/                              routes and layouts (server components)
components/
  <section>/                      the page's sections, as converted (server components)
  interactions/                   DOM behavior, one effect per file ("use client"),
    HeroTextReveal.tsx            rendered by the section it belongs to
    MenuToggle.tsx
  scenes/                         3D and canvas: one folder per scene
    <Scene>/
      <Scene>.tsx                 "use client": the <canvas>, sizing, mounting
      index.ts                    next/dynamic(() => import("./<Scene>"), { ssr: false })
lib/
  motion/                         shared by the effects, created once
    gsap.ts                       gsap + registerPlugin(ScrollTrigger, …), the site's eases
    smooth-scroll.ts              the one Lenis instance, synced with ScrollTrigger
  scenes/
    <scene>/                      framework-free: no React in here
      create.ts                   createScene(canvas, options) → { resize, update, dispose }
      materials.ts                materials and their uniforms
      assets.ts                   loaders: models, textures, environment, decoders
  hooks/                          small shared hooks (useReducedMotion, useInView…)
shaders/
  <scene>/
    <name>.vert.ts                export default /* glsl */ `…` (a TS module: no loader config)
    <name>.frag.ts
    <name>.wgsl.ts                WebGPU shaders the same way
public/
  3d/<scene>/                     models (.glb, .gltf + .bin), textures, .hdr/.exr, .ktx2
  3d/decoders/                    Draco, Basis/KTX2 and Meshopt decoders, copied from node_modules
content/site.json                 every text, link and image path
styles/tokens.css                 colors, fonts, sizes as named variables (@theme)
```

- An effect that belongs to one section lives in `components/interactions/` and is
  rendered by that section; anything two effects share (the GSAP setup, the
  smooth scroller, a custom ease, a pointer tracker) goes in `lib/motion/`.
- A scene's rendering code is plain TypeScript in `lib/scenes/<scene>/` (easy to
  read next to the original, testable, no re-renders); its React component only
  creates the canvas, calls `createScene`, forwards resize, scroll and pointer,
  and calls `dispose()` in its cleanup.
- Name files after what they do on the page (`ProjectsSlider`, `HeroWater`),
  not after the original's file names (`inline-12`, `chunk-4f2a`).

## The method: one script at a time

Never rebuild several scripts in one go: when the check fails you can't tell
which one is wrong.

1. **Pick the next one** from inventory.md (the first with Status `todo`).
   Skip analytics, consent banners, chat widgets and A/B tests: mark them
   `not needed`. A script with no elements on the page is often a helper of
   another one or code for another page: read it, then decide.
2. **Read all of it**: the script; the markup of its elements (search its classes
   and ids in `components/` and `app/`); the page HTML around them; the CSS
   rules for the classes it switches (in `app/**/globals.css`); anything it shares
   with other scripts (a global it sets or reads, `window.lenis`, a custom event).
   A script others depend on (smooth scrolling, a page loader that others wait
   for) is rebuilt first and exposes what the others need.
   Then its recordings (inventory.md says which involve its classes). Copy their
   numbers; don't estimate from the minified code.
3. **Write down what it does** in one or two lines per effect: trigger (load,
   enters view, scroll position, hover, click, resize, timer), elements, what
   changes (properties, from → to), duration and easing, and when it undoes
   itself. This is what you'll check against.
4. **Get a baseline**: `npm run check:motion -- --section "<the section's selector>" --classes <its classes> --interact`
   (the dev server runs on port 3831). It shows how the project differs now.
5. **Write it** where "Where the code goes" says: a client component in
   `components/interactions/`, named after what it does (`HeroTextReveal.tsx`,
   `MenuToggle.tsx`), rendered from the section's component (or from the layout
   when it's page-wide), with what effects share in `lib/motion/`. A script that
   draws (WebGL, WebGPU, three.js, a canvas) becomes a scene instead: see "3D and
   canvas" below. The rules:
   - `"use client"`, and everything in **one `useEffect` that returns a cleanup**
     undoing all of it: listeners, observers, timers, animation frames, tweens,
     timelines, ScrollTriggers (`gsap.context(() => …, root)` and `ctx.revert()`),
     classes and inline styles it added, elements it created. React runs effects
     twice in development; the cleanup must make that invisible.
   - **The same behavior**: the same elements, values, durations, easings,
     breakpoints (`matchMedia` / `gsap.matchMedia()` with the site's exact
     queries) and order. Copy the numbers. Don't improve, simplify or "modernize"
     what the visitor sees.
   - Elements: refs when they're in the component, otherwise
     `root.querySelectorAll(".class")` scoped to the section. Keep every class
     the CSS needs, and switch the same state classes the site did.
   - Libraries from npm (`npm i gsap lenis swiper split-type …`), at the major
     version the site used (`.livery-build/site/assets.json` and the file headers in
     `.livery-build/site/` tell you). `gsap.registerPlugin(ScrollTrigger)` once, in the
     client. jQuery becomes plain DOM code. No CDN `<script>` tags, and never
     load anything from `.livery-build/`.
   - Starting states: if the site hides something before its script reveals it
     (opacity 0, a clip-path, text split into lines), the first frame must match:
     set the starting state in CSS or in `gsap.set` before paint
     (`useLayoutEffect`) so nothing flashes, and never leave text invisible when
     the effect can't run (no JS, reduced motion: show the end state).
   - Server-safe: no `window`, `document` or `Math.random()` during render;
     only inside the effect. Hydration errors fail the check.
   - Smooth scrolling (Lenis, Locomotive): one instance for the page, driving
     ScrollTrigger (`lenis.on("scroll", ScrollTrigger.update)` and
     `gsap.ticker.add((t) => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`).
     Other effects read it, never create their own.
   - Pinned sections change the page's length: `ScrollTrigger.refresh()` after
     fonts and images load (`document.fonts.ready`, the window `load` event).
6. **Check** with the same command as the baseline, then the whole page:
   `npm run check -- --page <page>`. Done when there are no new errors or failed
   requests, the views match, no moving property differs, every recorded hover and
   click on its elements ends in the same state, and by hand in a browser
   it behaves the same: scroll down and back up, hover, click, resize across a
   breakpoint, leave the page and come back.
7. **Record it**: Status `rebuilt in components/interactions/<File>.tsx` in
   inventory.md. Then the next script.

If a rebuild doesn't match after a few honest tries, leave it out (the page must
still look right without it), mark it `stuck` with what differs, and tell the
owner.

## 3D and canvas

No script on this page creates a 3D renderer; this applies if one turns up. What you have for scenes:

- `.livery-build/handoff/shaders/`: every shader the site wrote, one file each (GLSL
  `.vert.glsl` / `.frag.glsl`, WebGPU `.wgsl`), named after its script.
  inventory.md lists them per script with their uniforms. These are exact: copy
  them, don't rewrite them.
- `.livery-build/site/`: the models, environment maps, compressed textures and decoders
  the scene loads, as downloaded, at their original paths (relative references
  inside a .gltf still work). `.livery-build/site/assets.json` lists the rest, textures
  included, with their URLs.

How to rebuild a scene:

1. **Keep the same engine and major version** (three.js r-number in inventory.md,
   Babylon.js, OGL, PixiJS): `npm i three@0.<r>` and `@types/three`. A scene is
   not the place to switch libraries; react-three-fiber only if the owner asks.
2. **Port the setup as it is** into `lib/scenes/<scene>/create.ts`: renderer
   options (antialias, alpha, `toneMapping`, `outputColorSpace`, the pixel ratio
   cap, e.g. `Math.min(devicePixelRatio, 2)`), camera, lights, fog, materials,
   post-processing, the render loop. Same constants. `createScene(canvas, options)`
   returns `{ resize(width, height), update(state), dispose() }`.
3. **Shaders** go in `shaders/<scene>/<name>.frag.ts` as
   ``export default /* glsl */ `…` `` (copied from `.livery-build/handoff/shaders/`). Keep
   uniform names, `#define`s and precision.
4. **Assets**: copy what the scene loads into `public/3d/<scene>/`, keeping
   relative paths between a .gltf and its .bin and textures. Draco, KTX2/Basis
   and Meshopt decoders come from `node_modules` (e.g.
   `three/examples/jsm/libs/draco/`) into `public/3d/decoders/`, never a CDN.
5. **The component** `components/scenes/<Scene>/<Scene>.tsx` (`"use client"`,
   loaded through `next/dynamic` with `ssr: false`): render the `<canvas>` with the
   same classes and size as the original element, call `createScene` in an
   effect, forward resize (`ResizeObserver`), scroll (from the shared smooth
   scroller or ScrollTrigger, not a second listener) and pointer, and in the
   cleanup call `dispose()`: `renderer.dispose()`, every geometry, material and
   texture, `renderer.forceContextLoss()`, and `cancelAnimationFrame`. React
   mounts it twice in development; a scene that doesn't dispose leaks a WebGL
   context each time (browsers allow about 16).
6. **Same behavior around it**: pause rendering when the canvas is off screen
   or the tab is hidden if the site did; the same fallback when WebGL or WebGPU
   isn't available (`navigator.gpu` checks, a poster image); the same
   `prefers-reduced-motion` handling.
7. **WebGPU**: three's `WebGPURenderer` (`three/webgpu`) falls back to WebGL2 by
   itself; call `await renderer.init()` before the first frame. Raw WebGPU code
   keeps its device, pipeline and bind group setup as written, with WGSL from
   `.livery-build/handoff/shaders/`.
8. **Babylon.js**: `@babylonjs/core` (and `@babylonjs/loaders` for glTF), with
   imports from their own files so the bundle stays small; `engine.dispose()` in
   the cleanup. **Spline**: `@splinetool/react-spline` with the same scene file
   (its `.splinecode` is in `.livery-build/site/`): put it in `public/3d/`.
9. **Check**: a canvas changes with time, so `npm run check:motion` hides
   canvases by default. Compare a scene with `--mask none` and look at the
   screenshots side by side; `npm run check` reports whether each page draws
   the same kinds of canvases (webgl2, webgpu, 2d) as the original. Then look at
   it by hand: the first frame, scrolling through it, the pointer, a resize.

## When every script is done

- `npm run check` passes on every page at every width;
  `npm run check:motion -- --widths 1440,1024,390 --interact` passes on every page.
- `npm run build` and `npx tsc --noEmit` pass.
- No component imports or references `.livery-build/`, and nothing loads from the
  original site's hosts.
