import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { messages } from "../src/i18n/messages.ts";
import {
  translate,
  productCount,
  isLanguage,
  isTheme,
} from "../src/i18n/core.ts";
import { buildSpecificationText } from "../src/specification.ts";
import { filterProducts, emptyFilters } from "../src/catalog.ts";

test("English and Russian dictionaries cover every literal UI translation", () => {
  const source = ts.createSourceFile(
    "App.tsx",
    readFileSync(new URL("../src/App.tsx", import.meta.url), "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  function visit(node: ts.Node) {
    if (
      ts.isCallExpression(node) &&
      node.expression.getText(source) === "t" &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0])
    )
      assert.ok(
        messages[node.arguments[0].text],
        `Missing UI translation: ${node.arguments[0].text}`,
      );
    ts.forEachChild(node, visit);
  }
  visit(source);
});
test("all product descriptions and feature labels have both translations", () => {
  const source = ts.createSourceFile(
    "products.ts",
    readFileSync(new URL("../src/data/products.ts", import.meta.url), "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );
  let checked = 0;
  function visit(node: ts.Node) {
    if (ts.isVariableDeclaration(node) && node.initializer) {
      if (
        node.name.getText(source) === "descriptions" &&
        ts.isArrayLiteralExpression(node.initializer)
      )
        for (const item of node.initializer.elements)
          if (ts.isStringLiteral(item)) {
            assert.ok(messages[item.text], `Missing description: ${item.text}`);
            checked++;
          }
      if (
        node.name.getText(source) === "featureTranslations" &&
        ts.isObjectLiteralExpression(node.initializer)
      )
        for (const item of node.initializer.properties)
          if (
            ts.isPropertyAssignment(item) &&
            ts.isStringLiteral(item.initializer)
          ) {
            assert.ok(
              messages[item.initializer.text],
              `Missing feature: ${item.initializer.text}`,
            );
            checked++;
          }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  const suppliedProducts = JSON.parse(
    readFileSync(
      new URL("../src/data/supplied-diesel-products.json", import.meta.url),
      "utf8",
    ),
  );
  for (const product of suppliedProducts)
    for (const label of [
      product.name,
      product.description,
      product.additive,
      product.source,
      product.formulation,
      product.series,
      ...product.features,
    ]) {
      assert.ok(messages[label], `Missing supplied product translation: ${label}`);
      checked++;
    }
  assert.ok(checked >= 40);
});
test("all product names keep the RIGOL brand and grade in every language", () => {
  for (const file of ["source-products.json", "supplied-diesel-products.json"]) {
    const products = JSON.parse(
      readFileSync(new URL(`../src/data/${file}`, import.meta.url), "utf8"),
    );
    for (const { name, viscosity } of products) {
      assert.ok(messages[name], `Missing product translation: ${name}`);
      for (const language of ["uz", "en", "ru"] as const) {
        const label = translate(language, name);
        assert.ok(label.startsWith(`RIGOL ${viscosity}`), label);
      }
    }
  }
});
test("translations preserve interpolation parameters and contain nonempty copy", () => {
  const parameters = (s: string) =>
    [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
  for (const [key, values] of Object.entries(messages))
    for (const value of values) {
      assert.ok(value.trim(), key);
      assert.deepEqual(parameters(value), parameters(key), key);
    }
  assert.equal(
    translate("en", "{name} haqida batafsil", { name: "RIGOL 5W-30" }),
    "More about RIGOL 5W-30",
  );
  assert.equal(translate("uz", "Qovushqoqlik"), "Qovushqoqlik");
  assert.equal(translate("ru", "Qovushqoqlik"), "Вязкость");
  assert.equal(translate("ru", "API SP"), "API SP");
});
test("product counts follow English and Russian plural rules", () => {
  assert.equal(productCount("en", 1), "1 product");
  assert.equal(productCount("en", 2), "2 products");
  assert.equal(productCount("ru", 1), "1 товар");
  assert.equal(productCount("ru", 2), "2 товара");
  assert.equal(productCount("ru", 5), "5 товаров");
  assert.equal(productCount("ru", 11), "11 товаров");
  assert.equal(productCount("ru", 21), "21 товар");
  assert.equal(productCount("uz", 12), "12 ta mahsulot");
});
test("translated search terms work while canonical filter values remain unchanged", () => {
  const items = [
    {
      name: "RIGOL 5W-30",
      type: "passenger",
      viscosity: "5W-30",
      formulation: "To‘liq sintetik",
      volume: "4L",
      series: "Motor oil",
      standards: ["API SP"],
      searchTerms: ["Полностью синтетическое", "Легковые автомобили"],
    },
  ];
  assert.equal(
    filterProducts(items, {
      ...emptyFilters,
      query: "синтетическое",
      formulation: "To‘liq sintetik",
    }).length,
    1,
  );
  assert.equal(items[0].formulation, "To‘liq sintetik");
});
test("downloaded specifications follow the selected language and preserve technical standards", () => {
  const p = {
    name: "RIGOL 5W-30",
    description:
      "Zamonaviy dvigatellarda yonilg‘i tejamkorligi va toza ishlash uchun to‘liq sintetik moy.",
    viscosity: "5W-30",
    formulation: "To‘liq sintetik",
    volume: "4L",
    type: "passenger",
    standards: ["API SP", "ILSAC GF-6A"],
    features: ["Dvigatel tozaligi"],
    source: "Mahsulotlar katalogi",
  };
  const ru = buildSpecificationText(p, (key, values) =>
    translate("ru", key, values),
  );
  assert.match(ru, /ИНФОРМАЦИЯ О ПРОДУКТЕ/);
  assert.match(ru, /Вязкость: 5W-30/);
  assert.match(ru, /Чистота двигателя/);
  assert.match(ru, /API SP\nILSAC GF-6A/);
  assert.doesNotMatch(ru, /Qovushqoqlik|Tavsif|mahsulot/);
  const en = buildSpecificationText(p, (key, values) =>
    translate("en", key, values),
  );
  assert.match(en, /Viscosity: 5W-30/);
  assert.match(en, /Engine cleanliness/);
  assert.doesNotMatch(en, /https?:\/\//);
  assert.doesNotMatch(ru, /https?:\/\//);
  const diesel = buildSpecificationText(
    { ...p, name: "RIGOL 10W-40 Diesel", volume: "20L", source: "Taqdim etilgan mahsulot yorlig‘i" },
    (key, values) => translate("en", key, values),
  );
  assert.match(diesel, /Supplied product label/);
  assert.match(diesel, /20L/);
});
test("invalid saved preferences are rejected", () => {
  assert.ok(isLanguage("uz") && isLanguage("en") && isLanguage("ru"));
  assert.ok(!isLanguage("de") && !isLanguage(null));
  assert.ok(isTheme("dark") && isTheme("light"));
  assert.ok(!isTheme("invalid"));
});
