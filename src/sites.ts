export interface Site {
  /** Where each icon goes: right before this element, which gets hidden when it is an icon too. */
  anchor: string;
  /** Anchors that belong to a folder. */
  folder: string;
  name(anchor: Element): string | null | undefined;
}

export const sites = {
  github: {
    anchor: [
      ".react-directory-filename-column", // file list
      ".PRIVATE_TreeView-item-content", // sidebar tree
      "[data-tree-entry-type] > .ActionList-content", // pull request tree
    ]
      .map((row) => `${row} :is(.octicon-file, .octicon-file-directory-fill, .octicon-file-directory-open-fill)`)
      .join(),
    folder: ".octicon-file-directory-fill, .octicon-file-directory-open-fill",
    name: (anchor) =>
      anchor
        .closest(".react-directory-filename-column, .PRIVATE_TreeView-item-content, .ActionList-content")
        ?.querySelector("a[title], .PRIVATE_TreeView-item-content-text, .ActionList-item-label")?.textContent,
  },
  gitlab: {
    // file list, then sidebar and merge request trees, where file icons have no class
    anchor: ':is(.tree-item-link, .file-row-name) :is(.folder-icon, svg:has(use[href*="/file_icons"]))',
    folder: ".folder-icon",
    // the text of long names is split in two
    name: (anchor) => anchor.closest("[title]")?.getAttribute("title"),
  },
  bitbucket: {
    anchor: [
      'td:first-child > a[target="_self"][aria-label] svg', // file list
      "li > button[aria-expanded] > :first-child [aria-label] > svg", // pull request folders
      'a[href^="#chg-"] > span[role="presentation"]', // pull request files, whose own icon is their status
    ].join(),
    folder: 'a[href$="/"] svg, button svg',
    name(anchor) {
      const row = anchor.closest("a, button");
      const text = row?.matches('[href^="#chg-"]') ? anchor.textContent : row?.textContent;
      const label = row?.getAttribute("aria-label");
      return !label || label.endsWith(`, ${text}`) ? text : null;
    },
  },
} satisfies Record<string, Site>;

export type SiteId = keyof typeof sites;

export const siteOf = (host: string) =>
  (({ "github.com": "github", "gitlab.com": "gitlab", "bitbucket.org": "bitbucket" }) as Record<string, SiteId>)[host];
