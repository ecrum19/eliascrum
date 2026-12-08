// @vitest-environment node
import { readFile } from "node:fs/promises";
import { QueryEngine } from "@comunica/query-sparql";
import { Parser, Store } from "n3";
import { expect, it } from "vitest";
import { SEARCH_EXAMPLES } from "../../src/utils/searchExamples";
import { searchByKeyword } from "../../src/utils/siteSearch";

// The same published graph the SPARQL search loads in the browser.
const graph = new Store(
  new Parser().parse(
    await readFile(new URL("../../public/site-data.ttl", import.meta.url), "utf8"),
  ),
);
const engine = new QueryEngine();
const WORK_TYPES = new Set(["Publication", "Talk", "Poster", "Software"]);

it.each(SEARCH_EXAMPLES)(
  "$label finds the same work by keyword and by SPARQL",
  async (example) => {
    const bindings = await (
      await engine.queryBindings(example.sparql, { sources: [graph] })
    ).toArray();
    const bySparql = bindings
      .map((row) => `${row.get("type")?.value}: ${row.get("title")?.value}`)
      .sort();
    const byKeyword = searchByKeyword(example.keyword, 200)
      .filter((result) => WORK_TYPES.has(result.type))
      .map((result) => `${result.type}: ${result.title}`)
      .sort();
    expect(bySparql.length).toBeGreaterThan(0);
    expect(bySparql).toEqual(byKeyword);
  },
);
