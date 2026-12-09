import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { expertiseByLocale } from "../src/content/expertise.ts";

const testsDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(testsDirectory, "..");

async function filesBelow(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const target = path.join(directory, entry.name);
      return entry.isDirectory() ? filesBelow(target) : [target];
    }),
  );
  return files.flat();
}

async function publicSource() {
  const candidates = [
    ...(await filesBelow(path.join(projectRoot, "src"))),
    ...(await filesBelow(path.join(projectRoot, "public"))),
  ].filter((file) => /\.(?:ts|tsx|css|json|svg|txt)$/u.test(file));

  const chunks = await Promise.all(
    candidates.map(async (file) => ({ file, content: await readFile(file, "utf8") })),
  );
  return chunks;
}

async function readBrand() {
  return JSON.parse(
    await readFile(path.join(projectRoot, "src", "content", "brand.config.json"), "utf8"),
  );
}

async function readLocalizedContent() {
  return readFile(path.join(projectRoot, "src", "content", "localized-content.ts"), "utf8");
}

test("le nom commercial reste piloté par la configuration", async () => {
  const brand = await readBrand();
  assert.equal(brand.name, "Caraaios");
  assert.equal(brand.shortName, "Caraaios");

  // Le chrome et les pages lisent brand.config.json ; seuls les contenus
  // rédactionnels (citations clients) peuvent écrire le nom en toutes lettres.
  const layoutFiles = (await publicSource()).filter(({ file }) =>
    /src[/\\](?:components|routes)[/\\]/u.test(file),
  );
  const occurrences = layoutFiles.filter(({ content }) => content.includes(brand.name));
  assert.deepEqual(
    occurrences.map(({ file }) => path.relative(projectRoot, file)),
    [],
    "Le nom de marque ne doit pas être codé en dur dans les composants ou les routes",
  );
});

test("la transformation Data & IA s’appuie sur les mêmes expertises en français et en anglais", async () => {
  const brand = await readBrand();
  const content = await readLocalizedContent();

  assert.equal(brand.category, "Conseil et ingénierie en transformation Data & IA");
  assert.equal(brand.territory, "Data & AI Transformation");
  assert.match(content, /brandCategory: brand.category/u);
  assert.match(content, /brandCategory: "Data & AI transformation consulting and engineering"/u);

  const expected = [
    ["data-strategy-foundations", "Data Strategy & Foundations"],
    ["agentic-ai", "Agentic AI"],
    ["ai-adoption-enablement", "AI Adoption & Enablement"],
  ];
  for (const list of Object.values(expertiseByLocale)) {
    assert.deepEqual(
      list.map(({ id, title }) => [id, title]),
      expected,
    );
    const [data, agentic] = list;
    assert.match(JSON.stringify(data.capabilities), /CRM/u);
    assert.match(agentic.principle, /évaluation|evaluation/iu);
    assert.doesNotMatch(JSON.stringify(agentic.capabilities), /\bCRM\b/u);
  }
});

test("les anciennes promesses et le mailto ont quitté la surface publique", async () => {
  const source = (await publicSource()).map(({ content }) => content).join("\n");
  const forbidden = [
    "FLOW",
    "Agence IA",
    "agence d'intelligence artificielle",
    "agence d’intelligence artificielle",
    "Agent autonome 24/7",
    "Exécuter 24/7",
    "Zéro ressaisie",
    "CRM qui prévoit",
    "Transformation digitale",
    "collectif de freelances",
    "mise à disposition d’un expert",
    "85 %",
    "20 heures",
    "2 minutes",
    "hello@flow.agency",
    "flow.agency",
    "mailto:",
  ];

  for (const phrase of forbidden) {
    assert.equal(source.includes(phrase), false, `Contenu interdit détecté : ${phrase}`);
  }
});

test("les métriques QBR sous gate ne sont pas publiées", async () => {
  const source = (await publicSource()).map(({ content }) => content).join("\n");
  const gatedMetrics = ["11/11", "33/33", "285/285", "< 5 min", "moins de cinq minutes"];

  for (const metric of gatedMetrics) {
    assert.equal(source.includes(metric), false, `Métrique QBR encore publiée : ${metric}`);
  }
});

test("les routes des maquettes existent", async () => {
  const routeFiles = [
    "index.tsx",
    "work.tsx",
    "realisations.tsx",
    "methode.tsx",
    "a-propos.tsx",
    "contact.tsx",
    "journal.tsx",
    "mentions-legales.tsx",
    "confidentialite.tsx",
  ];

  const available = await readdir(path.join(projectRoot, "src", "routes"));
  for (const route of routeFiles)
    assert.equal(available.includes(route), true, `Route absente : ${route}`);
});

test("la navigation des maquettes est identique dans les deux langues", async () => {
  const content = await readLocalizedContent();
  const navigationBlocks = content.match(/navigation: \[[\s\S]*?\n {4}\]/gu) ?? [];
  assert.equal(navigationBlocks.length, 2, "Une navigation doit être définie par langue");

  const targets = navigationBlocks.map((block) => (block.match(/to: "[^"]+"/gu) ?? []).join(","));
  assert.deepEqual(
    targets[0],
    'to: "/work",to: "/realisations",to: "/methode",to: "/a-propos",to: "/journal"',
  );
  assert.equal(targets[0], targets[1], "FR et EN doivent pointer vers les mêmes routes");
});

test("les six situations restent identifiées comme illustratives", async () => {
  const source = await readFile(path.join(projectRoot, "src", "content", "use-cases.ts"), "utf8");
  const ids = source.match(/\bid:\s*"/gu) ?? [];
  assert.equal(ids.length, 6);
  assert.match(source, /CAS D’USAGE ILLUSTRATIF/u);
  for (const field of [
    "before",
    "context",
    "execution",
    "intelligence",
    "humanControl",
    "outcome",
  ]) {
    const occurrences = source.match(new RegExp(`\\b${field}:`, "gu")) ?? [];
    assert.equal(occurrences.length, 6, `Champ de narration incomplet : ${field}`);
  }

  // La version anglaise expose les mêmes six situations.
  const content = await readLocalizedContent();
  const englishCases = content.match(/\n {4}cases: \[[\s\S]*?\n {4}\],/u)?.[0] ?? "";
  assert.equal(
    (englishCases.match(/\bid: "/gu) ?? []).length,
    6,
    "Six situations attendues en anglais",
  );
  assert.match(content, /illustrativeStatus: "ILLUSTRATIVE USE CASE"/u);
});

test("les chiffres de contexte ont une source et un périmètre distincts des résultats clients", async () => {
  const evidence = JSON.parse(
    await readFile(path.join(projectRoot, "src/content/operational-evidence.json"), "utf8"),
  );
  assert.match(evidence.disclaimer, /pas des résultats clients ni des gains promis/u);
  assert.deepEqual(
    evidence.metrics.map(({ value }) => value),
    ["62", "95", "80"],
  );
  for (const metric of evidence.metrics) {
    const source = evidence.sources.find(({ id }) => id === metric.sourceId);
    assert.ok(source, `Source absente : ${metric.id}`);
    assert.equal(new URL(source.url).protocol, "https:");
    assert.ok(source.scope.length > 50);
  }
  const content = await readLocalizedContent();
  assert.match(
    content,
    /disclaimer: evidenceFr\.disclaimer/u,
    "L’accueil doit afficher l’avertissement des études",
  );
});

test("les anciennes routes convergent vers les pages des maquettes", async () => {
  for (const route of ["services.crm.tsx", "services.automatisation.tsx", "services.agentic.tsx"]) {
    const source = await readFile(path.join(projectRoot, "src", "routes", route), "utf8");
    assert.match(source, /to: "\/work"/u);
  }
  const legacyUseCases = await readFile(
    path.join(projectRoot, "src", "routes", "cas-usage.tsx"),
    "utf8",
  );
  assert.match(legacyUseCases, /to: "\/realisations"/u);
});

test("le formulaire dépend d’une destination configurable", async () => {
  const envExample = await readFile(path.join(projectRoot, ".env.example"), "utf8");
  const serverSource = await readFile(path.join(projectRoot, "src", "lib", "contact.ts"), "utf8");
  assert.match(envExample, /CONTACT_WEBHOOK_URL=/u);
  assert.match(serverSource, /delivery confirmed/u);
  assert.match(serverSource, /not_configured/u);
  assert.doesNotMatch(
    serverSource,
    /console\.(?:info|warn|error)\([^\n]*(?:email|process|impact)/u,
  );
});

test("le collectif remplace le dirigeant dans la présentation commerciale", async () => {
  const chunks = await publicSource();
  const brand = await readBrand();
  assert.equal(brand.teamModel, "Collectif d’exécution");
  assert.equal("founder" in brand, false);
  for (const { file, content } of chunks) {
    if (path.basename(file) === "legal.config.json") continue;
    // A signed editorial may credit its author; commercial copy keeps the collective model.
    const commercialContent =
      path.relative(projectRoot, file).replaceAll(path.sep, "/") === "src/content/perspectives.ts"
        ? content.replace('author: "Dorian Labry",', "")
        : content;
    assert.doesNotMatch(commercialContent, /Dorian|Labry|est dirigé par|brand\.founder/u);
  }
  const credentials = await readFile(path.join(projectRoot, "src/content/credentials.ts"), "utf8");
  assert.match(credentials, /Atteste des compétences évaluées/u);
  const badge = await readFile(
    path.join(projectRoot, "public/images/credentials/claude-certified-developer-foundations.png"),
  );
  assert.equal(badge.subarray(1, 4).toString(), "PNG");
});

test("les reconnaissances emploient les intitulés officiels sans qualifier de niveau", async () => {
  const credentials = await readFile(path.join(projectRoot, "src/content/credentials.ts"), "utf8");
  const localized = await readLocalizedContent();
  const partnerBadge = await readFile(
    path.join(projectRoot, "public/images/credentials/openai-select-partner.svg"),
    "utf8",
  );

  assert.match(credentials, /OpenAI Select Partner/u);
  assert.match(credentials, /openai\.com\/business\/partners/u);
  assert.match(credentials, /credly\.com\/badges/u);
  assert.match(partnerBadge, /<svg\b/u);
  assert.match(localized, /Caraaios est OpenAI Select Partner/u);
  assert.match(localized, /Caraaios is an OpenAI Select Partner/u);
  assert.doesNotMatch(localized, /\bcaraaios\b/u);
  assert.match(localized, /serveurs MCP/u);
  assert.match(localized, /MCP servers/u);
  assert.doesNotMatch(
    localized,
    /niveau Select|Select tier|membre du collectif|member of our collective/u,
  );
});

test("chaque bloc de contenu existe dans les deux langues", async () => {
  const content = await readLocalizedContent();
  const [french, english] = content.split(/\n {2}en: \{/u);
  assert.ok(english, "Le bloc anglais est introuvable");

  const topLevelKeys = (block) =>
    (block.match(/^ {4}[a-zA-Z]+:/gmu) ?? []).map((key) => key.trim());
  assert.deepEqual(
    topLevelKeys(french),
    topLevelKeys(english),
    "FR et EN doivent exposer les mêmes blocs de contenu",
  );
});
