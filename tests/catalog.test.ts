import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { filterProducts, emptyFilters } from "../src/catalog.ts";

const originalRecords = JSON.parse(
  readFileSync(
    new URL("../src/data/source-products.json", import.meta.url),
    "utf8",
  ),
);
const suppliedRecords = JSON.parse(
  readFileSync(
    new URL("../src/data/supplied-diesel-products.json", import.meta.url),
    "utf8",
  ),
);
const records = [...originalRecords, ...suppliedRecords];
const catalog = records.map((p: { name: string; formulation?: string; series?: string }) => ({
  ...p,
  formulation: p.formulation ?? (p.name.includes("Fully Synthetic")
    ? "To‘liq sintetik"
    : p.name.includes("Semi-Synthetic")
      ? "Yarim sintetik"
      : "Mineral"),
  series: p.series ?? (p.name.includes("Premium") ? "Premium" : "Motor oil"),
}));

test("catalog contains eight 4L and four supplied 20L diesel products", () => {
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
      existsSync(new URL(`../public/${p.type === "diesel" ? p.image : `images/${p.id}.webp`}`, import.meta.url)),
    );
    if (p.type === "diesel") {
      assert.equal(p.galleryImages.length, 3);
      assert.equal(p.galleryImages[0], p.image);
      for (const image of p.galleryImages) {
        assert.ok(existsSync(new URL(`../public/${image}`, import.meta.url)));
      }
      assert.deepEqual(p.standards, ["API CI-4", "ACEA E7"]);
    }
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

test("diesel filter separates 20L products from passenger oils with the same viscosity", () => {
  const result = filterProducts(catalog, {
    ...emptyFilters,
    type: "diesel",
    viscosity: "10W-40",
  });
  assert.equal(result.length, 1);
  assert.equal(result[0].volume, "20L");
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
      type: "passenger",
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
  assert.equal(filterProducts(catalog, emptyFilters).length, 12);
  filterProducts(catalog, { ...emptyFilters, formulation: "To‘liq sintetik" });
  assert.equal(JSON.stringify(catalog), original);
});
