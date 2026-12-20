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

test("catalog contains only the eight supplied 4L products", () => {
  assert.equal(records.length, 8);
  assert.equal(new Set(records.map((p: { id: string }) => p.id)).size, 8);
  assert.equal(
    records.filter((p: { type: string }) => p.type === "passenger").length,
    8,
  );
  assert.equal(
    records.filter((p: { type: string }) => p.type === "diesel").length,
    0,
  );
  for (const p of records) {
    assert.equal(p.volume, "4L");
    assert.ok(p.standards.length);
    assert.ok(
      existsSync(new URL(`../public/images/${p.id}.webp`, import.meta.url)),
    );
  }
});
test("viscosity filter isolates the correct product", () => {
  const result = filterProducts(catalog, {
    ...emptyFilters,
    type: "passenger",
    viscosity: "10W-40",
  });
  assert.equal(result.length, 1);
  assert.equal(result[0].id, "6798ef737556015e5b28c307");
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
      viscosity: "25W-50",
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
  assert.equal(filterProducts(catalog, emptyFilters).length, 8);
  filterProducts(catalog, { ...emptyFilters, formulation: "To‘liq sintetik" });
  assert.equal(JSON.stringify(catalog), original);
});
