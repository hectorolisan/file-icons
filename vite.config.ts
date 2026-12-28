import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import icons from "material-icon-theme/dist/material-icons.json" with { type: "json" };
import { defineConfig } from "vite";

const theme = "node_modules/material-icon-theme";

// some files are called "<name>.clone.svg": copied as "<name>.svg", the list of paths is not needed at runtime
function copyIcons() {
  mkdirSync("dist/files", { recursive: true });
  for (const [name, { iconPath }] of Object.entries(icons.iconDefinitions))
    copyFileSync(join(theme, "dist", iconPath.replace("./../", "../")), `dist/files/${name}.svg`);
  copyFileSync(`${theme}/LICENSE`, "dist/files/LICENSE");
}

export default defineConfig(({ mode }) =>
  mode === "content"
    ? {
        // content scripts cannot use imports, so this one is built apart, in a single file
        build: {
          emptyOutDir: false,
          copyPublicDir: false,
          rolldownOptions: { input: "src/content.ts", output: { format: "iife", entryFileNames: "content.js" } },
        },
      }
    : {
        base: "./",
        // inlined data: URLs would be blocked by the manifest CSP
        build: { assetsInlineLimit: 0 },
        plugins: [tailwindcss(), { name: "copy-icons", apply: "build", closeBundle: copyIcons }],
      },
);
