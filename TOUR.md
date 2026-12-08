# How guillermolasso.ec is built

A short tour of https://guillermolasso.ec/, a site made with jQuery and WordPress, as this folder has it: how the layout is put together, the type and colour, what moves and what makes it move. Every link opens the file it's about, so you can read along.

## At a glance

- **Made with** jQuery and WordPress, with jQuery and Swiper in its scripts.
- **4 sections**, top to bottom, each a component in [`components/`](<components/>).
- **The layout changes at** 600px, 1024px, 1376px and 1728px.
- **Set in** -apple-system.
- **19 scripts of its own** drive what moves; [`inventory.md`](<.claude/skills/rewrite-site-js/inventory.md>) lists them.
- **It loads 363 files** (38.6 MB), 2 of which failed during the scan.
- **Also on the page:** Google Analytics.

## The page, top to bottom

The page file is [`app/(home)/page.tsx`](<app/(home)/page.tsx>). It renders these sections in order:

1. **MastheadSection** ([`components/home/MastheadSection.tsx`](<components/home/MastheadSection.tsx>)). Moved by `main.js` and `jquery.js`.
2. **Post20Section** ([`components/home/Post20Section.tsx`](<components/home/Post20Section.tsx>)).
3. **Colophon** ([`components/layout/Colophon.tsx`](<components/layout/Colophon.tsx>)).
4. **CmplzCookiebanner1OptinSection** ([`components/home/CmplzCookiebanner1OptinSection.tsx`](<components/home/CmplzCookiebanner1OptinSection.tsx>)). Moved by `complianz.js`, `index.js` and `jquery.js`.

## The layout

The page is laid out mostly with flexbox: 185 flex containers and 4 grids. Content sits in a column up to 783px wide.

The grids it uses most:

- `grid-template-columns: 1fr auto 15px`
- `grid-template-columns: 1fr`
- `grid-template-columns: 100px 1fr 100px`

It changes shape at 600px, 1024px, 1376px and 1728px: in the components these are the `min-[…]:` and `max-[…]:` prefixes (or `sm:`, `md:`, `lg:`), in the CSS the `@media` rules. Resize the browser across them to watch it happen.

## Type and colour

The type is **-apple-system**, declared in [`app/globals.css`](<app/globals.css>).

The colours used most, in order: `#e9e9ea`, `#f9f9f9`, `#ddd`, `#444`, `#fff`, `#ffffff`.

## What moves, and what moves it

In CSS alone: 3 keyframe animations and 209 transitions (hover states, fades, the small things).

The rest is JavaScript. This folder has the markup and styles but not this code yet: the readable copies are reference, for rebuilding it.

- [`complianz.js`](<.livery-build/handoff/original/wp-content/plugins/complianz-gdpr/cookiebanner/js/complianz.js>) (2740 lines, from a file of the site): uses jQuery; listens for `keydown`, `click`, `cmplz_enable_category` and `cmplz_manage_consent_container_loaded`; watches elements scroll into view (IntersectionObserver); switches `.cmplz-banner-active`, `.cmplz-placeholder` and `.cmplz-`; touches [`page.tsx`](<app/(home)/page.tsx>), [`CmplzCookiebanner1OptinSection.tsx`](<components/home/CmplzCookiebanner1OptinSection.tsx>) and [`MilestonesSection.tsx`](<components/home/MilestonesSection.tsx>).
- [`index.js`](<.livery-build/handoff/original/wp-content/plugins/contact-form-7/includes/js/index.js>) (672 lines, from a file of the site): listens for `focus`, `click`, `change` and `wpcf7reset`; switches `.wpcf7-not-valid-tip`, `.wpcf7-not-valid` and `.too-long`; touches [`page.tsx`](<app/(home)/page.tsx>), [`CmplzCookiebanner1OptinSection.tsx`](<components/home/CmplzCookiebanner1OptinSection.tsx>) and [`MilestonesSection.tsx`](<components/home/MilestonesSection.tsx>).
- [`index.js`](<.livery-build/handoff/original/wp-content/plugins/contact-form-7/includes/swv/js/index.js>) (973 lines, from a file of the site): touches [`CtaSection.tsx`](<components/home/CtaSection.tsx>), [`CtagallerySection.tsx`](<components/home/CtagallerySection.tsx>) and [`FoundationSection.tsx`](<components/home/FoundationSection.tsx>).
- [`public.js`](<.livery-build/handoff/original/wp-content/plugins/debug-log-manager/assets/js/public.js>) (27 lines, from a file of the site): uses jQuery.
- [`main.js`](<.livery-build/handoff/original/wp-content/themes/lasso/assets/scripts/main.js>) (656 lines, from a file of the site): uses jQuery and Swiper; listens for `DOMContentLoaded`, `click`, `resize` and `scroll`; uses timers; switches `.blocked`, `.searching` and `.disabled`; touches [`CtagallerySection.tsx`](<components/home/CtagallerySection.tsx>), [`FoundationSection.tsx`](<components/home/FoundationSection.tsx>) and [`HeroSection.tsx`](<components/home/HeroSection.tsx>).
- [`navigation.js`](<.livery-build/handoff/original/wp-content/themes/lasso/js/navigation.js>) (100 lines, from a file of the site): listens for `click`, `focus`, `blur` and `touchstart`; switches `.nav-menu`, `.toggled` and `.focus`; touches [`SiteNavigation.tsx`](<components/layout/SiteNavigation.tsx>).
- [`hooks.js`](<.livery-build/handoff/original/wp-includes/js/dist/hooks.js>) (379 lines, from a file of the site).
- [`i18n.js`](<.livery-build/handoff/original/wp-includes/js/dist/i18n.js>) (561 lines, from a file of the site).
- …and 11 more in [`inventory.md`](<.claude/skills/rewrite-site-js/inventory.md>).

What those scripts actually do on the live page (durations, easings, start and end values) was measured in Chrome: [`.livery-build/recordings/`](<.livery-build/recordings/>).

## How the menu opens

[`complianz.js`](<.livery-build/handoff/original/wp-content/plugins/complianz-gdpr/cookiebanner/js/complianz.js>) opens it on `keydown`, `click` and `cmplz_enable_category`: it adds or removes `.cmplz-banner-active`, `.cmplz-placeholder` and `.cmplz-` on the elements in [`app/(home)/page.tsx`](<app/(home)/page.tsx>) and [`components/home/CmplzCookiebanner1OptinSection.tsx`](<components/home/CmplzCookiebanner1OptinSection.tsx>), and the CSS does the rest.

## Read next

- [`.livery-build/handoff/`](<.livery-build/handoff/>): the site's own scripts made readable, and its HTML as the server sends it.
- [`.livery-build/site/assets.json`](<.livery-build/site/assets.json>): every file the page loads, with its size.
- [`AGENTS.md`](<AGENTS.md>): how to finish the project with Claude Code (or any coding agent).
