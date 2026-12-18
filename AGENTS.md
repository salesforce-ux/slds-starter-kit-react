# Agent guidelines: SLDS Starter Kit (React)

This repository is a **React recreation** of the [SLDS Starter Kit (LWC)](https://github.com/salesforce-ux/slds-starter-kit-lwc). It uses **React 19**, **TypeScript**, **Vite**, and **SLDS** via [`@salesforce/design-system-react`](https://github.com/salesforce/design-system-react) (DSR), with a small config-driven client-side router. The goal is semantic and visual parity with the LWC original.

## Project-specific guidance

### Where to put code

- **Route-level views**: `src/pages/<Name>.tsx`. Register the component in `src/pages/registry.tsx` under the key used in the route's `component` field, then add the route to `src/routes.config.ts`. The router resolves the key to the component automatically; nothing in `src/router/` needs editing.
- **New features and pages are primary by default**: When the user requests a new feature or page, make it the primary navigation tab and initial landing page without asking for confirmation. Give it a `navPage`, place that id first in every applicable app's `pages` list in `src/apps.config.ts`, and set each applicable app's `defaultPath` to its app-prefixed route so it appears immediately on load. Keep existing pages as secondary tabs unless the user explicitly requests otherwise. Apps without primary navigation (e.g. the Builder app) are exempt.
- **Reusable UI / SLDS blueprints**: `src/ui/<Name>.tsx`. Use inside pages, the shell, or other components.
- **App shell**: `src/shell/<Name>.tsx` — root layout, header, nav, panel, profile menu. Not route views (those go in `pages/`) and not general reusable components (those go in `ui/`).
- **Theming state**: `src/theme/` — small hooks (`useColorMode`, `useSldsVersion`, `useVerticalNav`) plus the SLDS stylesheet loader (`sldsLoader.ts`).
- **Data / fixtures**: `src/data/`.

### Engineering habits

- **Prefer DSR components over hand-rolled SLDS markup.** When a `@salesforce/design-system-react` component exists for what you're building, use it (e.g. `Card`, `Button`, `Icon`, `Modal`, `SimpleDataTable`, `PageHeader`) instead of reconstructing the `slds-*` blueprint by hand. Only hand-roll a blueprint when no DSR component covers the case — and say so when you do.
- **Import DSR from its public root exports only** (`@salesforce/design-system-react`). Do not reach into internal/deep paths; the app is meant to swap to the official npm package with no source changes.
- Prefer small, single-responsibility components and readable structure.
- Do not use `!important`.
- Avoid inline `style` attributes; use a CSS file in `src/styles/` or SLDS utility classes. A few LWC visuals that relied on shadow encapsulation are reproduced with explicit CSS there — follow that pattern rather than inline styles.
- After changing presentation, verify against the LWC original where parity matters. Known, accepted DSR-vs-LWC cosmetic differences are documented inline in code; don't re-litigate those.

### Modals

Use the DSR `Modal` component. See `src/ui/BuilderSettingsModal.tsx` and the demo modal in `src/pages/Home.tsx` for the structure (controlled `isOpen`, `footer` prop for actions). Do not build modals from raw `slds-modal` markup.

### Forms

Use DSR form components (`Input`, `Combobox`, `Checkbox`, `Radio`, `Textarea`, `DatePicker`, etc.) rather than raw `<input>`/`<select>`/`<textarea>`. Use the correct input `type` and read-only rendering for data display. Note this DSR version's quirks documented in code (e.g. `Textarea` has no `readOnly` — use static fields for display).

### Routing

- Routes live in `src/routes.config.ts` as `{ path, component, title, navPage?, navLabel?, navPath?, navHighlight?, app? }`. `component` is a string key resolved in `src/pages/registry.tsx`.
- Path params use `:id` (e.g. `/contacts/:id`) and are passed to the page component.
- Only routes with `navPage` create a nav entry; child routes use `navHighlight` to light up a parent tab.
- Navigate with `navigate(path)` from `useRouter` (`src/router/`). Use `linkHref(path)` for anchors and preserve modified clicks. Pages builds use hash routing — never hard-code the base path in components.

### Apps

Three app modes in `src/apps.config.ts`: **Standard** (tabs, `/app`), **Console** (object switcher, `/console`), **Builder** (full-screen, `/builder`). Routes stay logical (un-prefixed); the router strips/prepends the active app's prefix (`stripAppPrefix`/`withAppPrefix`).

### Theming

SLDS 2 (Cosmos) is the default; SLDS 1 loads lazily on demand. Theme swap is handled by `src/theme/sldsLoader.ts` (toggles `<link data-slds>` sheets via the `media` attribute). Color mode adds `.slds-color-scheme_dark` on `<body>` and is only available under SLDS 2. Preferences persist under `slds-ui-slds-version`, `slds-ui-color-mode`, `slds-ui-vertical-nav`, and `shell-current-app`.

### Icons

SLDS sprites are copied by `vite-plugin-static-copy` and served at `/assets/node_modules/@salesforce-ux/design-system/assets/icons/**`. `IconSettings.iconPath` in `src/main.tsx` is set to match and is prefixed with the build base path. There is no icon codegen step. If icons render blank, check that `iconPath` matches the served sprite path.

### TypeScript

Shared app, route, and feature types live in `src/contracts.ts`. Callback types live in `src/events.ts`, and `Contact` lives in `src/data/contacts.ts`. Run `npm run typecheck` for a standalone compiler check.

### Testing

Run `npm run check` and `npm run test:e2e` before completing a change. Use `npm run test:e2e:pages` to check routing and asset loading on a Pages build under a repo subpath.

### Dependency note

`@salesforce/design-system-react` is pinned to an exact **v11 prerelease** (currently `11.0.0-rc.2`) from npm (prereleases can break between versions — e.g. alpha.5 renamed `DataTable` to `SimpleDataTable`). `npm install` may need `--legacy-peer-deps`. The package can't be patched from here — work around its quirks in app code (documented inline where they bite).

### GitHub Pages

Publish only through `npm run deploy`. It builds with hash routing and relative asset paths and pushes `dist/` to `gh-pages` on `origin`. Local development and standard builds use path routing.

For the first deployment, run the command to create `gh-pages`. Then select **Deploy from a branch**, **gh-pages**, and **/ (root)** in **Settings → Pages**. Get the published URL from that page.

Use `DEPLOY_BASE` when you need an absolute Pages asset base. For another push target, use the `gh-pages` options `-o <remote>` or `-r <url>`.
