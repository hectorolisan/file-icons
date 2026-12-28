import { loadSettings, type Settings } from "./settings";

export async function initPopup(): Promise<void> {
  const inputs = document.querySelectorAll<HTMLInputElement>("#settings input");
  const settings = await loadSettings();
  for (const input of inputs) {
    input.checked = settings[input.name as keyof Settings];
    input.addEventListener("change", () => chrome.storage.sync.set({ [input.name]: input.checked }));
  }
}
