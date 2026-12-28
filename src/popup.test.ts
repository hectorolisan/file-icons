// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { expect, it, vi } from "vitest";
import { initPopup } from "./popup";
import { defaults } from "./settings";

it("shows every setting and saves the changes", async () => {
  const set = vi.fn();
  vi.stubGlobal("chrome", { storage: { sync: { get: async () => ({ ...defaults, gitlab: false }), set } } });
  document.body.innerHTML = readFileSync("index.html", "utf8");
  await initPopup();

  const inputs = [...document.querySelectorAll<HTMLInputElement>("#settings input")];
  expect(inputs.map((input) => input.name)).toEqual(Object.keys(defaults));
  expect(inputs.map((input) => input.checked)).toEqual([true, false, true, true, false]);

  inputs[1]!.click();
  expect(set).toHaveBeenCalledWith({ gitlab: true });
});
