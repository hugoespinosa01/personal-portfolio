# The site's scripts

Everything https://guillermolasso.ec/ runs that is the site's own code (libraries such as GSAP,
jQuery or Lenis and analytics are left out: use their npm packages, and don't
rebuild tracking). The readable copies are in `.livery-build/handoff/original/`; none of
them runs in this project. Rebuild what each one does, in this order: scripts that
touch the page first, smallest first; code nothing on the page refers to last.

Classes and ids are read from each script's code and kept only when the page's
markup has them, so they are what the rebuilt version has to find. "Switches"
are state classes the script adds or removes (`is-open`, `active`…): the CSS
for those states is still in the project, so adding the same class gives the
same look.

Keep the **Status** column up to date as you work: `todo`, `rebuilt in <file>`,
`not needed (<why>)`, or `stuck (<what differs>)`.

| # | Script | From | Lines | Libraries | Draws with | Used in | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `wp-content/themes/lasso/js/navigation.js` | a file of the site | 100 | - | - | `SiteNavigation.tsx` | todo |
| 2 | `wp-content/themes/lasso/assets/scripts/main.js` | a file of the site | 656 | jQuery, Swiper | - | `CtagallerySection.tsx`, `FoundationSection.tsx`, `HeroSection.tsx`, `LastpostsSection.tsx` +8 | todo |
| 3 | `wp-content/plugins/contact-form-7/includes/js/index.js` | a file of the site | 672 | - | - | `page.tsx`, `CmplzCookiebanner1OptinSection.tsx`, `MilestonesSection.tsx`, `SearchFormSection.tsx` +2 | todo |
| 4 | `wp-content/plugins/contact-form-7/includes/swv/js/index.js` | a file of the site | 973 | - | - | `CtaSection.tsx`, `CtagallerySection.tsx`, `FoundationSection.tsx`, `SwiperSection3.tsx` +5 | todo |
| 5 | `wp-includes/js/jquery/jquery-migrate.js` | a file of the site | 1019 | jQuery | - | - | todo |
| 6 | `wp-content/plugins/complianz-gdpr/cookiebanner/js/complianz.js` | a file of the site | 2740 | jQuery | - | `page.tsx`, `CmplzCookiebanner1OptinSection.tsx`, `MilestonesSection.tsx`, `SearchFormSection.tsx` +7 | todo |
| 7 | `wp-includes/js/jquery/jquery.js` | a file of the site | 10717 | jQuery | - | `page.tsx`, `CmplzCookiebanner1OptinSection.tsx`, `MastheadSection.tsx`, `MilestonesSection.tsx` +3 | todo |
| 8 | `inline-1.js` | inline script 1 on the page | 4 | - | - | - | todo |
| 9 | `inline-2.js` | inline script 2 on the page | 4 | - | - | - | todo |
| 10 | `inline-3.js` | inline script 3 on the page | 8 | - | - | - | todo |
| 11 | `inline-4.js` | inline script 4 on the page | 9 | - | - | - | todo |
| 12 | `wp-content/plugins/debug-log-manager/assets/js/public.js` | a file of the site | 27 | jQuery | - | - | todo |
| 13 | `inline-5.js` | inline script 5 on the page | 52 | - | - | - | todo |
| 14 | `wp-includes/js/wp-emoji.js` | a file of the site | 268 | - | - | - | todo |
| 15 | `wp-includes/js/dist/hooks.js` | a file of the site | 379 | - | - | - | todo |
| 16 | `wp-includes/js/wp-emoji-loader.js` | a file of the site | 440 | - | canvas 2D | - | todo |
| 17 | `inline-6.js` | inline script 6 on the page | 442 | - | canvas 2D | - | todo |
| 18 | `wp-includes/js/twemoji.js` | a file of the site | 538 | jQuery | - | - | todo |
| 19 | `wp-includes/js/dist/i18n.js` | a file of the site | 561 | - | - | - | todo |

## 1. wp-content/themes/lasso/js/navigation.js

- Code: `.livery-build/handoff/original/wp-content/themes/lasso/js/navigation.js` (a file of the site, 100 lines)
- Classes it looks up: `menu-item-has-children`
- Classes it switches: `nav-menu`, `toggled`, `focus`, `aria-expanded`
- Ids: `site-navigation`
- Events and timing: `click`, `focus`, `blur`, `touchstart`
- Libraries: none
- Elements in: `components/layout/SiteNavigation.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 2. wp-content/themes/lasso/assets/scripts/main.js

- Code: `.livery-build/handoff/original/wp-content/themes/lasso/assets/scripts/main.js` (a file of the site, 656 lines)
- Classes it looks up: `site-header`, `searcher`, `item`, `hero`, `swiper`, `swiper-button-next`, `swiper-button-prev`, `swiper-pagination`, `milestones`, `swiper-primary`, `swiper-slide-year`, `dropdown`, `year`, `subsubmenu`, `submenu`, `has-content`, `swiper-secondary`, `months`, `swiper-slide`, `swiper-slide-event`, `menu`, `ctagallery`
- Classes it switches: `blocked`, `searching`, `disabled`, `active`, `modal-opened`, `selected`, `total-`, `animate-start`, `animate-end`, `fixed`, `absoluted`, `viewport`
- Ids: `btnMenuMobile`, `site-navigation`, `s`, `searchEmpty`, `searchClose`, `dropdownAction`, `arrowPrev`, `arrowNext`
- Events and timing: `DOMContentLoaded`, `click`, `resize`, `scroll`, `slideChange`, `(timers)`
- Libraries: jQuery, Swiper
- Elements in: `components/home/CtagallerySection.tsx`, `components/home/FoundationSection.tsx`, `components/home/HeroSection.tsx`, `components/home/LastpostsSection.tsx`, `components/home/MastheadSection.tsx`, `components/home/MilestonesSection.tsx`, `components/home/SearchFormSection.tsx`, `components/home/SwiperControlsSection.tsx`, `components/home/SwiperSection.tsx`, `components/home/SwiperSection2.tsx`, `components/home/SwiperSection3.tsx`, `components/layout/MenuPrincipalPie.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 3. wp-content/plugins/contact-form-7/includes/js/index.js

- Code: `.livery-build/handoff/original/wp-content/plugins/contact-form-7/includes/js/index.js` (a file of the site, 672 lines)
- Classes it looks up: none
- Classes it switches: `wpcf7-not-valid-tip`, `wpcf7-not-valid`, `too-long`, `too-short`, `active-on-any`, `no-js`, `js`, `aria-hidden`, `hidden`
- Ids: none
- Events and timing: `focus`, `click`, `change`, `wpcf7reset`, `input`, `load`, `reset`, `submit`, `wpcf7submit`, `wpcf7statuschanged`, `DOMContentLoaded`
- Libraries: none
- Elements in: `app/(home)/page.tsx`, `components/home/CmplzCookiebanner1OptinSection.tsx`, `components/home/MilestonesSection.tsx`, `components/home/SearchFormSection.tsx`, `components/home/SwiperControlsSection.tsx`, `components/layout/SiteNavigation.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 4. wp-content/plugins/contact-form-7/includes/swv/js/index.js

- Code: `.livery-build/handoff/original/wp-content/plugins/contact-form-7/includes/swv/js/index.js` (a file of the site, 973 lines)
- Classes it looks up: `text`
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: `components/home/CtaSection.tsx`, `components/home/CtagallerySection.tsx`, `components/home/FoundationSection.tsx`, `components/home/SwiperSection3.tsx`, `components/ui/SwiperSection3Item.tsx`, `components/ui/SwiperSection3Item2.tsx`, `components/ui/SwiperSection3Item3.tsx`, `components/ui/SwiperSection3Item4.tsx`, `components/ui/SwiperSection3Item5.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 5. wp-includes/js/jquery/jquery-migrate.js

- Code: `.livery-build/handoff/original/wp-includes/js/jquery/jquery-migrate.js` (a file of the site, 1019 lines)
- Classes it looks up: none
- Classes it switches: `active`
- Ids: none
- Events and timing: `load`, `mouseenter`, `mouseleave`, `(animation frames)`, `(timers)`
- Libraries: jQuery
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 6. wp-content/plugins/complianz-gdpr/cookiebanner/js/complianz.js

- Code: `.livery-build/handoff/original/wp-content/plugins/complianz-gdpr/cookiebanner/js/complianz.js` (a file of the site, 2740 lines)
- Classes it looks up: `skip-link`, `cmplz-accept`, `cmplz-save-preferences`, `cmplz-view-preferences`, `cmplz-categories`, `cmplz-category`, `cmplz-category-toggle`, `cmplz-deny`, `cmplz-header`
- Classes it switches: `cmplz-banner-active`, `cmplz-placeholder`, `cmplz-`, `cmplz-processed`, `cmplz-blocked-content-container`, `cmplz-placeholder-`, `cmplz-blocked-content-notice`, `cmplz-accept-category`, `cmplz-accept-`, `cmplz-activated`, `cmplz-iframe-styles`, `cmplz-iframe`, `video-wrap`, `cmplz-hidden`, `cmplz-show`, `cmplz-dismissed`, `cmplz-soft-cookiewall`, `cmplz-categories-visible`, `cmplz-fade-in`, `wp-video-shortcode`, `cmplz-wp-video-shortcode`, `cmplz-wp-video`, `show`, `loading`, `hidden`
- Ids: `cmplz-cookiebanner-container`, `cmplz-manage-consent`
- Events and timing: `keydown`, `click`, `cmplz_enable_category`, `cmplz_manage_consent_container_loaded`, `pointerdown`, `load`, `resize`, `cmplz_router_navigated`, `popstate`, `visibilitychange`, `pagehide`, `beforeunload`, `cmplz_consent_action`, `scroll`, `(IntersectionObserver)`
- Libraries: jQuery
- Elements in: `app/(home)/page.tsx`, `components/home/CmplzCookiebanner1OptinSection.tsx`, `components/home/MilestonesSection.tsx`, `components/home/SearchFormSection.tsx`, `components/home/SwiperControlsSection.tsx`, `components/layout/CmplzCategoryHeader.tsx`, `components/layout/CmplzCategoryHeader2.tsx`, `components/layout/CmplzCategoryHeader3.tsx`, `components/layout/CmplzCategoryHeader4.tsx`, `components/layout/CmplzHeader.tsx`, `components/layout/SiteNavigation.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 7. wp-includes/js/jquery/jquery.js

- Code: `.livery-build/handoff/original/wp-includes/js/jquery/jquery.js` (a file of the site, 10717 lines)
- Classes it looks up: none
- Classes it switches: `disabled`, `hidden`, `loading`, `show`, `fixed`
- Ids: none
- Events and timing: `unload`, `DOMContentLoaded`, `load`, `error`, `mouseenter`, `mouseleave`, `(animation frames)`, `(timers)`
- Libraries: jQuery
- Elements in: `app/(home)/page.tsx`, `components/home/CmplzCookiebanner1OptinSection.tsx`, `components/home/MastheadSection.tsx`, `components/home/MilestonesSection.tsx`, `components/home/SearchFormSection.tsx`, `components/home/SwiperControlsSection.tsx`, `components/layout/SiteNavigation.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 8. inline-1.js

- Code: `.livery-build/handoff/original/inline-1.js` (inline script 1 on the page, 4 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 9. inline-2.js

- Code: `.livery-build/handoff/original/inline-2.js` (inline script 2 on the page, 4 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 10. inline-3.js

- Code: `.livery-build/handoff/original/inline-3.js` (inline script 3 on the page, 8 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 11. inline-4.js

- Code: `.livery-build/handoff/original/inline-4.js` (inline script 4 on the page, 9 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 12. wp-content/plugins/debug-log-manager/assets/js/public.js

- Code: `.livery-build/handoff/original/wp-content/plugins/debug-log-manager/assets/js/public.js` (a file of the site, 27 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: jQuery
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 13. inline-5.js

- Code: `.livery-build/handoff/original/inline-5.js` (inline script 5 on the page, 52 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 14. wp-includes/js/wp-emoji.js

- Code: `.livery-build/handoff/original/wp-includes/js/wp-emoji.js` (a file of the site, 268 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: `(timers)`
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 15. wp-includes/js/dist/hooks.js

- Code: `.livery-build/handoff/original/wp-includes/js/dist/hooks.js` (a file of the site, 379 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 16. wp-includes/js/wp-emoji-loader.js

- Code: `.livery-build/handoff/original/wp-includes/js/wp-emoji-loader.js` (a file of the site, 440 lines)
- Draws with: canvas 2D (see "3D and canvas" in SKILL.md)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 17. inline-6.js

- Code: `.livery-build/handoff/original/inline-6.js` (inline script 6 on the page, 442 lines)
- Draws with: canvas 2D (see "3D and canvas" in SKILL.md)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 18. wp-includes/js/twemoji.js

- Code: `.livery-build/handoff/original/wp-includes/js/twemoji.js` (a file of the site, 538 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: `error`
- Libraries: jQuery
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 19. wp-includes/js/dist/i18n.js

- Code: `.livery-build/handoff/original/wp-includes/js/dist/i18n.js` (a file of the site, 561 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes
