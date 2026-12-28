# File Icons

Minimal Chrome and Brave extension that gives every file and folder its own icon on GitHub, GitLab and Bitbucket.

- **Manifest V3** — a popup and a content script, nothing leaves the browser.
- **[Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme)** — more than 1,200 icons and the rules that match them to each file, bundled in the extension.
- **Vite** + **TypeScript** — build, no framework, no runtime dependencies.
- **Tailwind CSS 4** — design tokens, light/dark mode following the system.
- **Fontsource** — self-hosted fonts.
- **Vitest** — unit tests; **Oxlint** + **Prettier** — linting and formatting.
- **pnpm** — package manager.

![cover](./public/cover.webp)

## Usage

Open any repository on `github.com`, `gitlab.com` or `bitbucket.org`. The icons appear in:

| Site      | File list | Sidebar tree | Pull / merge request tree |
| :-------- | :-------- | :----------- | :------------------------ |
| GitHub    | Yes       | Yes          | Yes                       |
| GitLab    | Yes       | Yes          | Yes                       |
| Bitbucket | Yes       | —            | Yes                       |

Click the icon of the extension to change the settings. They apply at once, without reloading the page:

- **GitHub**, **GitLab**, **Bitbucket** — turn the icons on or off on each site.
- **Iconos de carpetas** — use an icon for each folder name or keep the original ones.
- **Modo monocromo** — show every icon in gray.

> Tested signed out on Windows 11 with Chrome. Self-hosted instances are not supported.

### Permissions

| Permission                                  | Why                               |
| :------------------------------------------ | :-------------------------------- |
| `github.com`, `gitlab.com`, `bitbucket.org` | Add the icons to their file lists |
| `storage`                                   | Remember the settings             |

## Installation

1. Download `file-icons-vX.Y.Z.zip` from the [latest release](https://github.com/hectorolisan/file-icons/releases/latest) and unzip it.
2. Open `chrome://extensions` (or `brave://extensions`) and enable **Developer mode**.
3. Click **Load unpacked** and select the unzipped folder.

## Project Structure

```
/
├── .github/workflows/
│   ├── ci.yml              # Lint, format, test and build
│   └── release.yml         # Zip + GitHub release on v* tags
├── public/
│   ├── content.css         # Size of the icons, hides the original ones
│   ├── cover.webp
│   ├── icons/              # Extension icons (PNG only)
│   └── manifest.json       # Extension manifest, holds the version
├── src/
│   ├── content.ts          # Entry: keeps the icons up to date on the page
│   ├── icons.ts            # File or folder name to icon
│   ├── main.ts             # Entry: fonts, styles and popup
│   ├── popup.ts            # Reads and saves the settings
│   ├── render.ts           # Adds, updates and removes the icons
│   ├── settings.ts         # Settings and their defaults
│   ├── sites.ts            # Where the files are on each site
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
