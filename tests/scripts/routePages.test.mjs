import { describe, expect, it } from "vitest";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { STATIC_ROUTES, routePaths, writeRoutePages } from "../../scripts/write-route-pages.mjs";
import { loadSiteContent } from "../../scripts/lib/load-content.mjs";

const routerSource = await readFile(
  fileURLToPath(new URL("../../src/router.ts", import.meta.url)),
  "utf8",
);
const routerPaths = [...routerSource.matchAll(/path:\s*["']([^"']+)["']/g)].map((match) => match[1]);

describe("route pages", () => {
  it("gives every route in the router a page", async () => {
    const paths = routePaths(await loadSiteContent());
    expect(routerPaths.length).toBeGreaterThan(5);
    for (const routePath of routerPaths.filter((routePath) => routePath !== "/")) {
      if (!routePath.includes(":")) {
        expect(STATIC_ROUTES).toContain(routePath);
        continue;
      }
      const pattern = new RegExp(`^${routePath.replace(/:[^/]+/g, "[^/]+")}$`);
      expect(paths.some((candidate) => pattern.test(candidate)), routePath).toBe(true);
    }
  });

  it("includes one page per content entry", async () => {
    const content = await loadSiteContent();
    const paths = routePaths(content);
    const { entryPath, softwareCatalog, publicationCatalog } = content.catalogModule;
    expect(paths).toContain(entryPath(softwareCatalog.byId("solid-cockpit")));
    expect(paths).toContain(entryPath(publicationCatalog.byId("genome-sharing-review-2026")));
    expect(paths).toContain(content.fellowshipModule.getFellowshipDetailPath());
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("copies the app shell to <route>/index.html and never replaces another file", async () => {
    const distDir = await mkdtemp(path.join(os.tmpdir(), "route-pages-"));
    try {
      await writeFile(path.join(distDir, "index.html"), "<app shell>");
      await mkdir(path.join(distDir, "publications", "papers"), { recursive: true });

      expect(await writeRoutePages({ distDir, paths: ["/publications", "/software/solid-cockpit"] })).toBe(2);
      expect(await readFile(path.join(distDir, "publications", "index.html"), "utf8")).toBe("<app shell>");
      expect(await readFile(path.join(distDir, "software", "solid-cockpit", "index.html"), "utf8")).toBe(
        "<app shell>",
      );
      // Writing the same pages again is harmless.
      await expect(writeRoutePages({ distDir, paths: ["/publications"] })).resolves.toBe(1);

      await mkdir(path.join(distDir, "docs"));
      await writeFile(path.join(distDir, "docs", "index.html"), "<a public page>");
      await expect(writeRoutePages({ distDir, paths: ["/docs"] })).rejects.toThrow(/docs.index\.html already exists/);
    } finally {
      await rm(distDir, { recursive: true, force: true });
    }
  });
});
