#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadSiteContent } from "./lib/load-content.mjs";
import { isMain } from "./lib/cli.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const defaultDistDir = path.join(rootDir, "dist");

/**
 * Routes in src/router.ts without parameters. "/" is dist/index.html itself; "/work" redirects
 * in the app but still needs a page to redirect from. tests/scripts/routePages.test.mjs checks
 * this list against the router.
 */
export const STATIC_ROUTES = [
  "/about",
  "/about/cv",
  "/blogs",
  "/privacy",
  "/publications",
  "/software",
  "/software/utilities",
  "/talks",
  "/work",
];

/** Every page the app serves: the static routes and one detail page per content entry. */
export function routePaths({ catalogModule, fellowshipModule }) {
  const { entryPath, publicationCatalog, softwareCatalog, talkCatalog, posterCatalog } = catalogModule;
  const entries = [publicationCatalog, softwareCatalog, talkCatalog, posterCatalog].flatMap(
    (catalog) => catalog.entries,
  );
  const paths = [
    ...STATIC_ROUTES,
    ...entries.map((entry) => entryPath(entry)),
    fellowshipModule.getFellowshipDetailPath(),
  ];
  return [...new Set(paths)].sort();
}

/**
 * GitHub Pages answers an address without a file with 404.html and status 404, so every page
 * but the home page reached search engines and link previews as "not found". Copy the app shell
 * to <route>/index.html for each route so each is served with status 200; GitHub Pages redirects
 * /route to /route/, and the router drops that slash again. Unknown addresses still get 404.
 */
export async function writeRoutePages({ distDir = defaultDistDir, paths }) {
  const shell = await fs.readFile(path.join(distDir, "index.html"), "utf8");
  for (const route of paths) {
    const target = path.join(distDir, ...route.split("/").filter(Boolean), "index.html");
    const existing = await fs.readFile(target, "utf8").catch(() => null);
    if (existing !== null && existing !== shell) {
      throw new Error(`${path.relative(distDir, target)} already exists; the route ${route} would replace it.`);
    }
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, shell, "utf8");
  }
  return paths.length;
}

async function main() {
  const paths = routePaths(await loadSiteContent());
  const count = await writeRoutePages({ paths });
  console.log(`Wrote ${count} route pages to dist/.`);
}

if (isMain(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
