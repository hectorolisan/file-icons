# AGENTS.md

This file provides guidance to coding agents when working with code in this repository.

## Project

**File Icons** is a Manifest V3 extension for Chrome and Brave: it replaces the generic file and folder icons of GitHub,
GitLab and Bitbucket with the ones of Material Icon Theme. Vite + TypeScript + Tailwind CSS 4, no framework, no runtime
dependencies. All visible content is in Spanish.

## Commands

pnpm is the package manager (`pnpm-lock.yaml` is committed; npm/bun also work).

- `pnpm dev` — serves the popup as a normal page at localhost:5173 (layout only, there is no `chrome` API there)
- `pnpm build` — type-check + unpacked extension in `./dist` (load it from `chrome://extensions`)
- `pnpm lint` — Oxlint
- `pnpm format` / `pnpm format:check` — Prettier
- `pnpm test` — Vitest, node environment by default; DOM tests opt into jsdom with `// @vitest-environment jsdom`

CI: `.github/workflows/ci.yml` runs lint, format check, tests and build on PRs and `main`. Actions are pinned to a SHA.
No Dependabot: dependencies are updated by hand. `pnpm-workspace.yaml` sets `minimumReleaseAge: 1440` (no package
published less than a day ago).

Release: bump `version` in `public/manifest.json` (its only home, `package.json` has none), then push the tag
`v<version>`. `.github/workflows/release.yml` checks that both match and publishes the zip.

## Architecture

`content.ts` runs on the three sites and calls `render()` (`render.ts`) on every change of the page, once per frame at
most. `render()` finds the rows with the selectors of `sites.ts`, asks `icons.ts` for the icon and puts an `<img>` right
before the original one. The popup only writes to `chrome.storage.sync`; the content script listens to it.

- **`render()` must change nothing when it is up to date**: its own changes trigger the observer, so anything else is an
  endless loop. A test covers it.
- **Never remove or edit the original icon**: React and Vue still manage it. `public/content.css` hides the `svg` that
  follows our `<img>`, so removing ours restores the page.
- **`sites.ts` is what breaks when a site changes its markup.** Avoid generated class names (`css-1ax5apw`). The fixtures
  in `render.test.ts` are trimmed copies of the real pages: update both, then check the real sites by hand.
- **Bitbucket pull requests**: the icon of a file is its status (added, modified…), so ours goes next to it.
- **Page data is untrusted**: names are only used as keys of a `Map`, never as part of a URL or as HTML.
- **Two builds**: content scripts cannot use imports, so `vite build --mode content` packs that one in a single file.
- **Icon data** comes from `material-icon-theme`. `vite.config.ts` copies its SVGs to `dist/files` with their license, and
  only the used parts of its JSON get into the bundle. To update the icons, update the package.
- **Light themes** are detected by the text color of the page: each site has its own theme switch.
- **Permissions**: `src/manifest.test.ts` enforces the list of permissions and sites.
- **CSP**: `public/manifest.json` only allows the extension's own files on its pages. No inline scripts or styles, no
  `data:` URLs (hence `assetsInlineLimit: 0`) and no network.
- **Body font**: Chrome injects its own unlayered `body` font on extension pages, so ours is set outside `@layer`.
- **Icons**: PNG only, black rounded square like the other extensions. Chrome does not accept SVG or WebP.
- **Design tokens**: same system as `color-picker`, in `src/style.css`. Light/dark follows `prefers-color-scheme`. Use
  the tokens, not hardcoded colors.

## Conventions

- Conventional Commits, in English, lowercase, no body.
- Features go in a `feat/<slug>` branch with a pull request; everything else goes straight to `main`.
- Code, comments and docs in English.
