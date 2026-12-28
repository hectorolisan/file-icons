import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import manifest from "../public/manifest.json";
import { siteOf } from "./sites";

it("asks only for the permissions it needs", () => {
  expect(manifest.permissions).toEqual(["storage"]);
  const keys = Object.keys(manifest);
  for (const key of ["host_permissions", "optional_permissions", "optional_host_permissions", "background"])
    expect(keys).not.toContain(key);
});

it("runs and shares its icons only on the supported sites", () => {
  const [script] = manifest.content_scripts;
  expect(manifest.web_accessible_resources).toEqual([{ resources: ["files/*.svg"], matches: script!.matches }]);
  expect(script!.matches.map((match) => siteOf(new URL(match).hostname))).toEqual(["github", "gitlab", "bitbucket"]);
});

it("ships every icon it declares", () => {
  for (const icon of Object.values(manifest.icons)) expect(existsSync(`public/${icon}`), icon).toBe(true);
});
