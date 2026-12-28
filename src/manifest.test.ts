import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import manifest from "../public/manifest.json";

it("ships every icon it declares", () => {
  for (const icon of Object.values(manifest.icons)) expect(existsSync(`public/${icon}`), icon).toBe(true);
});
