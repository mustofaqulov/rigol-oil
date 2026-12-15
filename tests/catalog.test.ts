import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { filterProducts, emptyFilters } from "../src/catalog.ts";

const records = JSON.parse(
  readFileSync(
    new URL("../src/data/source-products.json", import.meta.url),
    "utf8",
  ),
);
const catalog = records.map((p: { name: string }) => ({
  ...p,
  formulation: p.name.includes("Fully Synthetic")
    ? "To‘liq sintetik"
    : p.name.includes("Semi-Synthetic")
      ? "Yarim sintetik"
      : "Mineral",
  series: p.name.includes("Premium") ? "Premium" : "Motor oil",
}));

test("source catalog contains all 12 unique products and their packaged sizes", () => {
  assert.equal(records.length, 12);
  assert.equal(new Set(records.map((p: { id: string }) => p.id)).size, 12);
  assert.equal(
    records.filter((p: { type: string }) => p.type === "passenger").length,
    8,
  );
  assert.equal(
    records.filter((p: { type: string }) => p.type === "diesel").length,
    4,
  );
  for (const p of records) {
    assert.equal(p.volume, p.type === "diesel" ? "20L" : "4L");
    assert.ok(p.standards.length);
    assert.ok(
      existsSync(new URL(`../public/images/${p.id}.webp`, import.meta.url)),
    );
  }
});
test("combined engine and viscosity filters isolate the correct product", () => {
  const result = filterProducts(catalog, {
    ...emptyFilters,
    type: "diesel",
    viscosity: "10W-40",
  });
  assert.equal(result.length, 1);
  assert.equal(result[0].id, "67d3fefb7556015e5b28c4e3");
});
test("search handles case, whitespace and multiple specification terms", () => {
  const result = filterProducts(catalog, {
    ...emptyFilters,
    query: "  5w-30    API sp  ",
  });
  assert.equal(result.length, 2);
  assert.ok(
    result.every((p: { viscosity: string }) => p.viscosity === "5W-30"),
  );
});
test("incompatible filters and unknown search produce an empty result", () => {
  assert.equal(
    filterProducts(catalog, {
      ...emptyFilters,
      type: "diesel",
      viscosity: "0W-20",
    }).length,
    0,
  );
  assert.equal(
    filterProducts(catalog, { ...emptyFilters, query: "nonexistent-product" })
      .length,
    0,
  );
});
test("cleared filters restore all results without changing the source", () => {
  const original = JSON.stringify(catalog);
  assert.equal(filterProducts(catalog, emptyFilters).length, 12);
  filterProducts(catalog, { ...emptyFilters, formulation: "To‘liq sintetik" });
  assert.equal(JSON.stringify(catalog), original);
});
