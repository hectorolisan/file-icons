import { render } from "./render";
import { loadSettings } from "./settings";
import { siteOf, type SiteId } from "./sites";

async function start(id: SiteId) {
  let settings = await loadSettings();
  let queued = false;
  const update = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      render(id, settings);
    });
  };

  const observer = new MutationObserver(update);
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributeFilter: ["aria-expanded", "title"],
  });
  // theme changes
  observer.observe(document.documentElement, { attributeFilter: ["class", "data-color-mode"] });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", update);

  chrome.storage.onChanged.addListener(async () => {
    settings = await loadSettings();
    update();
  });
  update();
}

const id = siteOf(location.hostname);
if (id) void start(id);
