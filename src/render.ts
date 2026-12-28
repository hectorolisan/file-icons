import { fileIcon, folderIcon } from "./icons";
import type { Settings } from "./settings";
import { sites, type Site, type SiteId } from "./sites";

const CLASS = "file-icons-extension";

// each site has its own theme switch, but all of them use light text on dark
function isLight(): boolean {
  const [r = 0, g = 0, b = 0] = getComputedStyle(document.body).color.match(/\d+/g)?.map(Number) ?? [];
  return r + g + b < 384;
}

/** Brings the icons up to date. Changes nothing when they already are, so it can run on every mutation. */
export function render(id: SiteId, settings: Settings): void {
  const site: Site = sites[id];
  const stale = new Set(document.querySelectorAll<HTMLImageElement>(`img.${CLASS}`));
  const onLight = isLight();

  for (const anchor of settings[id] ? document.querySelectorAll(site.anchor) : []) {
    // GitHub joins folders with a single child: "src/main/java"
    const name = site.name(anchor)?.trim().split("/").pop();
    const folder = anchor.matches(site.folder);
    if (!name || name === ".." || (folder && !settings.folders)) continue;

    const open = anchor.closest("[aria-expanded]")?.getAttribute("aria-expanded") === "true";
    const src = chrome.runtime.getURL(
      `files/${folder ? folderIcon(name, open, onLight) : fileIcon(name, onLight)}.svg`,
    );

    let img = anchor.previousElementSibling as HTMLImageElement | null;
    if (img?.classList.contains(CLASS)) stale.delete(img);
    else {
      img = document.createElement("img");
      img.className = CLASS;
      img.alt = "";
      anchor.before(img);
    }
    if (img.src !== src) img.src = src;
    if (img.classList.contains("mono") !== settings.mono) img.classList.toggle("mono");
  }
  for (const img of stale) img.remove();
}
