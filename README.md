# File Icons

Minimal Chrome and Brave extension that gives every file and folder its own icon on GitHub, GitLab and Bitbucket.

- **Manifest V3** — a popup and a content script, nothing leaves the browser.
- **[Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme)** — more than 1,200 icons and the rules that match them to each file, bundled in the extension.
- **Vite** + **TypeScript** — build, no framework, no runtime dependencies.
- **Tailwind CSS 4** — design tokens, light/dark mode following the system.
- **Fontsource** — self-hosted fonts.
- **Vitest** — unit tests; **Oxlint** + **Prettier** — linting and formatting.
- **pnpm** — package manager.

## Project Structure

```
/
├── .github/workflows/
│   ├── ci.yml              # Lint, format, test and build
│   └── release.yml         # Zip + GitHub release on v* tags
├── public/
│   ├── icons/              # Extension icons (PNG only)
│   └── manifest.json       # Extension manifest, holds the version
├── src/
│   ├── main.ts             # Entry: fonts and styles
│   └── style.css           # Tailwind + design tokens
├── index.html              # Popup markup and credits
├── AGENTS.md
├── LICENSE
├── package.json
└── vite.config.ts
```

Tests live next to each file as `*.test.ts`.

## Available Scripts

| Command             | Action                                                    |
| :------------------ | :-------------------------------------------------------- |
| `pnpm install`      | Install all dependencies                                  |
| `pnpm dev`          | Serve the popup as a page at `localhost:5173`             |
| `pnpm build`        | Type-check and build the unpacked extension into `./dist` |
| `pnpm lint`         | Run Oxlint                                                |
| `pnpm format`       | Format with Prettier                                      |
| `pnpm format:check` | Check formatting                                          |
| `pnpm test`         | Run Vitest                                                |

> You can also use `npm` or `bun` if you prefer.

## Releasing

Bump `version` in `public/manifest.json`, commit, then push the matching tag (`v1.2.3`). The release workflow fails if they differ.

## License

[MIT](./LICENSE). The icons belong to [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme), also MIT.

---

Developed by Héctor Olivares Sánchez.
Inspired by [File Icons for GitHub and GitLab](https://github.com/homerchen19/github-file-icons).
