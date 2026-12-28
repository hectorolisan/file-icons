import { expect, it } from "vitest";
import * as theme from "material-icon-theme/dist/material-icons.json";
import { fileIcon, folderIcon } from "./icons";

it("matches the whole name, then the longest extension", () => {
  expect(fileIcon("package.json", false)).toBe("nodejs");
  expect(fileIcon("data.json", false)).toBe("json");
  expect(fileIcon("icons.test.ts", false)).toBe("test-ts");
  expect(fileIcon("icons.ts", false)).toBe("typescript");
});

it("ignores case", () => {
  expect(fileIcon("README.md", false)).toBe("readme");
  expect(folderIcon("SRC", false, false)).toBe("folder-src");
});

it("matches joined folders by their path, then by the last one", () => {
  expect(folderIcon(".github/workflows", false, false)).toBe("folder-gh-workflows");
  expect(folderIcon("packages/core/src", true, false)).toBe("folder-src-open");
});

it("falls back to the generic icon", () => {
  for (const name of ["unknown", "a.unknown", "constructor", "a.constructor", ""])
    expect(fileIcon(name, false)).toBe("file");
  expect(folderIcon("constructor", true, false)).toBe("folder-open");
});

it("uses the variant for light themes", () => {
  expect(fileIcon("SConstruct", true)).toBe("scons_light");
  expect(fileIcon("SConstruct", false)).toBe("scons");
  expect(folderIcon("jinja", true, true)).toBe("folder-jinja-open_light");
});

it("only builds names of icons that exist", () => {
  for (const name of [...Object.keys(theme.folderNames), "other"])
    for (const open of [true, false])
      for (const onLight of [true, false])
        expect(theme.iconDefinitions).toHaveProperty([folderIcon(name, open, onLight)]);
});
