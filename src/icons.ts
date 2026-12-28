import { fileExtensions, fileNames, folderNames, light } from "material-icon-theme/dist/material-icons.json";

// a Map, so that a file called "constructor" finds nothing
const lookup = (names: Record<string, string>) =>
  new Map(Object.entries(names).map(([name, icon]) => [name.toLowerCase(), icon]));

const dark = { names: lookup(fileNames), extensions: lookup(fileExtensions), folders: lookup(folderNames) };
const overrides = {
  names: lookup(light.fileNames),
  extensions: lookup(light.fileExtensions),
  folders: lookup(light.folderNames),
};

export function fileIcon(name: string, onLight: boolean): string {
  const find = (kind: "names" | "extensions", key: string) =>
    (onLight ? overrides[kind].get(key) : undefined) ?? dark[kind].get(key);
  const parts = name.toLowerCase().split(".");
  let icon = find("names", parts.join("."));
  // longest extension first: "test.ts" before "ts"
  for (let i = 1; !icon && i < parts.length; i++) icon = find("extensions", parts.slice(i).join("."));
  return icon ?? "file";
}

/** Sites join folders with a single child, and some of those paths have their own icon: ".github/workflows". */
export function folderIcon(path: string, open: boolean, onLight: boolean): string {
  const find = (key: string) => (onLight ? overrides.folders.get(key) : undefined) ?? dark.folders.get(key);
  const key = path.toLowerCase();
  const icon = find(key) ?? find(key.slice(key.lastIndexOf("/") + 1)) ?? "folder";
  return open ? icon.replace(/(_light)?$/, "-open$1") : icon;
}
