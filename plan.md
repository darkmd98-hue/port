# APERTURE ROW — implementation plan

## Product and implementation approach

Build a single-page, responsive vintage camera-shop storefront for the fictional Berlin shop APERTURE ROW. Honor the supplied brief's intent of a single-file landing page by putting the page markup, design system, and application logic together in one self-contained `index.html`; keep only the package/build metadata and required route manifest separate. The site is static and client-side: no authentication, database, server, checkout integration, or customer data persistence is needed. External photography/product imagery will use exactly the Higgsfield URLs in the brief, through the specified image proxy and requested width variants.

### Project structure

- `index.html` — all page structure, inline CSS, and vanilla JavaScript. Includes responsive fixed header, pinned lens-ring hero, interactive product detail drawer, cart/dropdown and toast, Bench, Catalog, Visit booking form, sample-photo lightbox, and oversized footer wordmark. Camera/product data is represented as structured JS objects to keep repeated UI behavior consistent.
- `package.json` and lockfile — pinned package-manager metadata and Vite dev/build scripts; Vite is the minimal local preview/build dependency.
- `public/manus-routes.json` — required static route manifest for `/` and `/tides.html`; copied to the build output by Vite.
- `dist/` — generated static deployment output; not hand-edited.

The production shape is a static Vite build, with no managed server or database. The existing runtime port 3000 is retained. Routes are `/` (APERTURE ROW — Vintage Cameras · Berlin) and `/tides.html` (Tides in Motion — APERTURE ROW); image requests go directly to the supplied external URLs.

## Design

### Design Movement

Dark analog-instrument editorial: a precision-machined lens interface translated into a modern, high-contrast Berlin retail experience.

### Core Principles

- Treat the lens ring as the defining navigation device, not as a decorative background.
- Keep product selection tactile and legible: real supplied cutouts, restrained blue highlights, precise labels, clear prices.
- Make each motion explain a state change; keep motion bounded, brief, and idle-efficient.
- Prioritize responsive access and clear controls alongside the desktop cinematic layout.

### Color Philosophy

Use the specified near-black graphite foundation to evoke a darkroom and machined camera hardware. Cool electric blue is reserved for focus, active selection, and primary actions; muted grey carries secondary information. Use amber only for film-edge details and limited availability states, and green for the cart's successful-add state.

### Layout Paradigm

A full-viewport, sticky lens stage occupies the opening scroll sequence; subsequent content breaks into editorial two-column servicing and visit sections, then a three-column catalog and an oversized typographic footer. On small screens, the hero becomes a vertically accessible, swipe/drag-friendly focus stage and content stacks without clipping controls.

### Signature Elements

- A giant, top-down, machined lens ring with engraved labels, fine ticks, six orbiting camera cutouts, and a blue fixed index marker.
- A nine-blade aperture iris reused as the shop's service emblem and animated bench centerpiece.
- Film-print sample frames with amber edge markings and the APERTURE ROW circular aperture logo.

### Interaction Philosophy

Direct manipulation should feel like operating a camera: drag or use the wheel/keyboard to turn the hero; click a camera to inspect it; configure a kit and warranty before adding it to the cart. Bookings and checkout remain clearly demo-only, with immediate, understandable confirmations and no claim that a real order or appointment was submitted.

### Animation

Use the supplied easing curves and preserve short spring-like mechanical feedback. The hero uses a cached scroll target and a requestAnimationFrame loop only while visible/settling; ring ink is drawn to canvas only when its rotation changes and only over the visible arc. Accessories spring outward/inward with the active camera. Respect reduced-motion preferences by disabling long sweeps and substituting direct state changes. Use IntersectionObserver for section reveals and one-time count-up; update the iris only while visible and changing.

### Typography System

Load Barlow Condensed 500/600/700 for uppercase display titles and wordmark, Barlow Semi Condensed 500/600 for tracked uppercase labels, and Inter 400/500/600 for body copy and controls. Do not use monospace. Keep display type large and compact, labels spaced, and body copy comfortably readable at mobile sizes.

### Brand Essence

A carefully serviced, film-first Berlin camera shop for curious shooters who want character and dependable working gear. Personality: precise, tactile, welcoming.

### Brand Voice

Headlines are clipped and confident; product details are specific; actions are clear and low-pressure. Examples: “OPENED. / CLEANED. / CALIBRATED.” and “Bring your camera in. We’ll take a look.”

### Wordmark & Logo

Set APERTURE ROW in a custom-spaced Barlow Condensed wordmark; pair it with a 40px blue circular emblem containing six fine aperture-blade strokes that rotate in sync with the hero.

### Signature Brand Color

Focus Blue `#3d7bff`, with a pale optical highlight `#7aa4ff`.

## Functional scope

1. **Header and hero:** compacting fixed header with section links (header CART and BOOK A SESSION controls are hidden); full pinned hero with all six specified camera records, top-down ring/canvas rendering, active and neighboring camera selection, controls (wheel, pointer drag, dots, keyboard, Enter), active-camera details, index/aperture readout, transition states, motion blur while turning, accessories, and responsive geometry.
2. **Product detail and cart:** right-side drawer (full width on mobile), camera plate and pointer tilt, specs/condition, camera-only and shooter-kit options, warranty toggle, three supplied sample prints and lightbox, price changes, fly-to-cart feedback, cart count/dropdown/removal/total, demo checkout notice, and add confirmation toast.
3. **The Bench:** servicing copy, three animated count-up statistics, and a nine-blade SVG iris that responds to hover and section progress.
4. **Catalog:** three category columns with the six supplied camera products, exact names/types/years/prices/status behavior, plus the four additional reserved/sold-out/waitlist items with notification-style toast feedback.
5. **Visit and footer:** booking form with date two days ahead, time/session/name fields, 1.1-second submission state, generated `AR-####` confirmation, six-second reset, visit details, reveal animations, and giant footer wordmark.

## Complete build workflow

1. Confirm this plan, then create `TODO.md` preserving the concrete acceptance details in the supplied brief.
2. Configure project diagnostics for JavaScript, HTML, and CSS; add Vite metadata with an explicit package-manager pin and checked-in lifecycle-script policy; create the route manifest before starting Vite.
3. Implement the one-file storefront against the exact assets, camera data, tokens, responsive geometry, interactions, and performance constraints in the attachment.
4. Declare the Vite development command through the managed runtime at port 3000; verify the app responds and that `/manus-routes.json` returns the expected JSON. Check project diagnostics and run the production build.
5. Resolve actionable code issues, inspect the final source/build output, update outcome status only when implemented, then commit and push the intended change to the canonical `origin/main` to save the required Manus checkpoint. Do not publish unless separately requested; auto-publish is currently off.


## Part 2 — Tides in Motion

Add `/tides.html` as a separate single-file scroll-story page in `public/tides.html`, preserving the existing Part 1 storefront at `/`. The page keeps its CSS and JavaScript inline, uses no JS libraries and no page-specific build tooling, and is copied unchanged by Vite from `public/`. Reuse the Part 1 fixed header shell (84px, compacts to 70px after 40px, z-index 50) without adding a second header design or a collections navigation; the “View All Collections” pill remains the specified process-section callout. Add a clickable “POSTERS” item after “CATALOG” and before “VISIT” in the existing header on both pages, linking to `/tides.html`; keep Tides-to-storefront navigation via the shared brand and section links. Keep all supplied Higgsfield sources remote through their exact image-proxy variants, except the direct CloudFront silent sky video. Add `/tides.html` to the static route manifest. The page has four linked story beats: pixel-icon headline assembly, coastal card fan/scatter/pile/wheel with process copy, a gated dawn sky panel and instant-camera lens zoom, then a sideways manifesto with character and object reveals. Use the Part 1 dark tokens, grain and easing, self-hosted Inter variable font only, computed responsive CSS variables, a fine-pointer wheel smoother and native touch scrolling, and reduced-motion fallbacks. Keep the existing static Vite build/runtime and do not publish unless asked.

