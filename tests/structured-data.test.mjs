import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { createSiteGraph, serializeJsonLd } from "../src/lib/structured-data.ts";

const brand = JSON.parse(
  await readFile(new URL("../src/content/brand.config.json", import.meta.url), "utf8"),
);
const navigation = [
  { to: "/work", label: "Expertise" },
  { to: "/contact", label: "Contact" },
];

test("the commercial brand and its legal publisher are distinct connected entities", () => {
  const graph = createSiteGraph(
    brand,
    "fr",
    { path: "/", title: "Accueil", description: "Présentation" },
    navigation,
  )["@graph"];
  const organization = graph.find((entry) => entry["@type"] === "Organization");
  const commercialBrand = graph.find((entry) => entry["@type"] === "Brand");
  const website = graph.find((entry) => entry["@type"] === "WebSite");
  assert.equal(organization.name, brand.legalName);
  assert.equal(commercialBrand.name, brand.name);
  assert.notEqual(organization["@id"], commercialBrand["@id"]);
  assert.equal(organization.identifier.value, "943812297");
  assert.equal(website.publisher["@id"], organization["@id"]);
  assert.equal(website.about["@id"], commercialBrand["@id"]);
  assert.equal(website.potentialAction, undefined);
});

test("each public page describes its own canonical URL and actual navigation", () => {
  for (const locale of ["fr", "en"]) {
    const graph = createSiteGraph(
      brand,
      locale,
      { path: "/work?token=private#section", title: "Expertise", description: "Description" },
      navigation,
    )["@graph"];
    const page = graph.find((entry) => entry["@type"] === "WebPage");
    const website = graph.find((entry) => entry["@type"] === "WebSite");
    assert.equal(page.url, "https://caraaios.com/work");
    assert.equal(page.inLanguage, locale);
    assert.deepEqual(
      website.hasPart.map((entry) => entry.url),
      ["https://caraaios.com/work", "https://caraaios.com/contact"],
    );
    assert.equal(page.isPartOf["@id"], website["@id"]);
  }
});

test("JSON-LD preserves text without allowing a closing script injection", () => {
  const input = { name: "</script><script>alert(1)</script>" };
  const serialized = serializeJsonLd(input);
  assert.ok(!serialized.includes("<"));
  assert.deepEqual(JSON.parse(serialized), input);
});
