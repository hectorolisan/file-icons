// @vitest-environment jsdom
import { beforeEach, expect, it, vi } from "vitest";
import { render } from "./render";
import { defaults } from "./settings";
import type { SiteId } from "./sites";

vi.stubGlobal("chrome", { runtime: { getURL: (path: string) => `ext://${path}` } });

const icons = () => [...document.querySelectorAll("img")].map((img) => img.src.replace("ext://files/", ""));

// trimmed copies of the real pages
const pages: Record<SiteId, string> = {
  github: `
    <table><tr><td><div class="react-directory-filename-column">
      <svg class="octicon octicon-file-directory-fill"></svg><a title="src/main/docs"><span>src/main/</span>docs</a>
    </div></td></tr><tr><td><div class="react-directory-filename-column">
      <svg class="octicon octicon-file"></svg><a title="README.md">README.md</a>
    </div></td></tr></table>
    <ul role="tree"><li role="treeitem" aria-expanded="true">
      <svg class="octicon octicon-chevron-down"></svg>
      <div class="PRIVATE_TreeView-item-content"><div>Loading</div>
        <div><svg class="octicon octicon-file-directory-open-fill"></svg></div>
        <span class="PRIVATE_TreeView-item-content-text">src</span>
      </div>
    </li></ul>
    <ul><li data-tree-entry-type="file"><a class="ActionList-content">
      <svg class="octicon octicon-file"></svg><span class="ActionList-item-label"> a.py </span>
    </a></li></ul>
    <button class="ActionList-content"><svg class="octicon octicon-file"></svg>
      <span class="ActionList-item-label">menu.py</span></button>`,
  gitlab: `
    <a class="tree-item-link" title="docs"><span><svg class="folder-icon"></svg></span>docs</a>
    <a class="tree-item-link" title="README.md"><span><svg class="file-icon"><use href="/assets/file_icons/file_icons-1.svg#file"></use></svg></span>README.md</a>
    <a class="folder file-row" aria-expanded="true"><span class="file-row-name" title="src">
      <span><svg class="folder-icon"></svg></span><span>s</span><span>rc</span></span></a>
    <span class="file-row-name" title="a.py"><span><svg class="s16"><use href="/assets/file_icons/file_icons-1.svg#file"></use></svg></span></span>`,
  bitbucket: `
    <table><tr><td><a aria-label="Directory, docs" href="docs/" target="_self"><span><svg></svg></span><span>docs</span></a></td></tr>
    <tr><td><a aria-label="File, README.md" href="README.md" target="_self"><span><svg></svg></span><span>README.md</span></a></td></tr>
    <tr><td><a aria-label="Open menu" href="x" target="_self"><svg></svg>x.py</a></td></tr></table>
    <ul><li><button aria-expanded="true"><div><span role="img" aria-label="Directory"><svg></svg></span></div><span>src</span></button>
      <ul><li><a href="#chg-src/a.py"><div role="presentation"><span>Modified file</span><svg></svg></div>
        <span role="presentation"><span>a.py</span></span></a></li></ul></li></ul>`,
};

beforeEach(() => {
  document.body.style.color = "rgb(31, 35, 40)";
});

it.each(Object.keys(pages) as SiteId[])("adds the icons of %s", (id) => {
  document.body.innerHTML = pages[id];
  render(id, defaults);
  expect(icons()).toEqual(["folder-docs.svg", "readme.svg", "folder-src-open.svg", "python.svg"]);
});

it.each(Object.keys(pages) as SiteId[])("changes nothing on %s the second time", (id) => {
  document.body.innerHTML = pages[id];
  render(id, defaults);
  const observer = new MutationObserver(() => {});
  observer.observe(document, { subtree: true, childList: true, attributes: true });
  render(id, defaults);
  expect(observer.takeRecords()).toEqual([]);
});

it("follows the settings and restores the page", () => {
  document.body.innerHTML = pages.gitlab;
  render("gitlab", { ...defaults, folders: false, mono: true });
  expect(icons()).toEqual(["readme.svg", "python.svg"]);
  expect(document.querySelectorAll("img.mono")).toHaveLength(2);
  render("gitlab", { ...defaults, gitlab: false });
  expect(document.querySelectorAll("img")).toHaveLength(0);
  expect(document.querySelectorAll("svg")).toHaveLength(4);
});

it("updates rows that the site reuses", () => {
  document.body.innerHTML = pages.gitlab;
  render("gitlab", defaults);
  document.querySelector(".tree-item-link")!.setAttribute("title", "tests");
  document.querySelector(".file-row-name .s16")!.remove();
  render("gitlab", defaults);
  expect(icons()).toEqual(["folder-test.svg", "readme.svg", "folder-src-open.svg"]);
});

it("uses light icons only on light pages", () => {
  document.body.innerHTML = `<a class="tree-item-link" title="SConstruct"><svg class="file-icon"><use href="/assets/file_icons/file_icons-1.svg#file"></use></svg></a>`;
  render("gitlab", defaults);
  expect(icons()).toEqual(["scons_light.svg"]);
  document.body.style.color = "rgb(240, 246, 252)";
  render("gitlab", defaults);
  expect(icons()).toEqual(["scons.svg"]);
});
