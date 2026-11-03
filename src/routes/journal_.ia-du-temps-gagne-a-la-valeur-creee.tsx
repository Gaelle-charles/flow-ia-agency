import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownToLine, ArrowLeft, ArrowUpRight, Clock3 } from "lucide-react";

import { PageShell } from "@/components/site/PageShell";
import brand from "@/content/brand.config.json";
import {
  aiBenefits,
  openingParagraphs,
  perspective,
  perspectiveReadingMinutes,
  perspectiveSections,
  perspectiveSources,
  transformationLevels,
  type PerspectiveParagraph,
} from "@/content/perspectives";
import { pageHead } from "@/lib/seo";
import { serializeJsonLd } from "@/lib/structured-data";

export const Route = createFileRoute("/journal_/ia-du-temps-gagne-a-la-valeur-creee")({
  head: () => {
    const head = pageHead(perspective.path, "fr");
    return {
      ...head,
      meta: [
        ...head.meta.filter((meta) => !("property" in meta && meta.property === "og:type")),
        { name: "author", content: perspective.author },
        { property: "og:type", content: "article" },
        { property: "og:locale", content: "fr_FR" },
        { property: "og:image", content: `${brand.siteUrl}${perspective.socialImage}` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: perspective.title },
        { property: "article:author", content: `${brand.siteUrl}/a-propos` },
        { property: "article:section", content: "Performance opérationnelle" },
        { name: "twitter:image", content: `${brand.siteUrl}${perspective.socialImage}` },
        { name: "twitter:image:alt", content: perspective.title },
      ],
    };
  },
  component: PerspectivePage,
});

function SourceLink({ number }: { number: number }) {
  return (
    <sup className="ml-1 text-[0.65em]">
      <a
        href={`#source-${number}`}
        aria-label={`Voir la source ${number}`}
        className="perspective-source-link"
      >
        [{number}]
      </a>
    </sup>
  );
}

function Paragraph({ paragraph }: { paragraph: PerspectiveParagraph }) {
  return (
    <p className={paragraph.emphasis ? "perspective-emphasis" : undefined}>
      {paragraph.text}
      {paragraph.source && <SourceLink number={paragraph.source} />}
    </p>
  );
}

function ContentsLinks() {
  return (
    <ol className="mt-5 grid gap-4">
      {perspectiveSections.map((section, index) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="group flex items-start gap-3 text-[0.8125rem] leading-6 text-muted-foreground transition-colors hover:text-accent"
          >
            <span className="font-mono text-[0.6875rem] text-accent/80" aria-hidden="true">
              0{index + 1}
            </span>
            {section.shortTitle}
          </a>
        </li>
      ))}
      <li>
        <a
          href="#sources"
          className="inline-flex min-h-11 items-center text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          Sources et repères de lecture
        </a>
      </li>
    </ol>
  );
}

function BenefitsFigure() {
  return (
    <figure className="perspective-figure" aria-labelledby="benefits-title">
      <p className="perspective-figure-label">L’étude en perspective</p>
      <h3 id="benefits-title">Bénéfices de l’IA : observés et attendus</h3>
      <p className="perspective-figure-scope">
        Sciences de la vie et santé · sélection de 4 bénéfices · n = 378
      </p>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-forest" aria-hidden="true" />
          Observés aujourd’hui
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-sm border border-forest/30 bg-forest/15"
            aria-hidden="true"
          />
          Attendus
        </span>
      </div>
      <ul className="mt-6 grid gap-5">
        {aiBenefits.map((benefit) => (
          <li key={benefit.label}>
            <p className="mb-2 text-xs font-semibold sm:text-sm">{benefit.label}</p>
            <div className="grid gap-1.5">
              <div className="perspective-bar-row">
                <div className="perspective-bar-track" aria-hidden="true">
                  <div
                    className="h-full rounded-sm bg-forest"
                    style={{ width: `${benefit.observed}%` }}
                  />
                </div>
                <span>
                  <span className="sr-only">Observés aujourd’hui : </span>
                  {benefit.observed} %
                </span>
              </div>
              <div className="perspective-bar-row">
                <div className="perspective-bar-track" aria-hidden="true">
                  <div
                    className="h-full rounded-sm border border-forest/30 bg-forest/15"
                    style={{ width: `${benefit.expected}%` }}
                  />
                </div>
                <span>
                  <span className="sr-only">Attendus : </span>
                  {benefit.expected} %
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <figcaption>
        Source : Deloitte, figure 2, p. 10.
        <SourceLink number={6} /> Les attentes ne sont pas une projection chiffrée. Cet échantillon
        sectoriel ne décrit pas l’ensemble des entreprises.
      </figcaption>
    </figure>
  );
}

function TransformationFigure() {
  return (
    <figure className="perspective-figure" aria-labelledby="transformation-title">
      <h3 id="transformation-title">Trois niveaux de transformation</h3>
      <p className="perspective-figure-scope">Sciences de la vie et santé · n = 378</p>
      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        {transformationLevels.map((level) => (
          <div key={level.label} className="flex flex-col border-t border-ivory-border pt-4">
            <dt className="order-2 mt-2 text-xs leading-5">{level.label}</dt>
            <dd className="order-1 font-display text-3xl font-extrabold tracking-tight text-forest">
              {level.value} %
            </dd>
          </div>
        ))}
      </dl>
      <figcaption>
        Source : Deloitte, figure 3, p. 11.
        <SourceLink number={6} /> Somme de 99 % : effet des arrondis du rapport.
      </figcaption>
    </figure>
  );
}

function PerspectivePage() {
  const articleUrl = `${brand.siteUrl}${perspective.path}`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${articleUrl}#article`,
        url: articleUrl,
        headline: perspective.title,
        alternativeHeadline: perspective.subtitle,
        description: perspective.description,
        image: `${brand.siteUrl}${perspective.socialImage}`,
        inLanguage: "fr",
        articleSection: "Performance opérationnelle",
        isAccessibleForFree: true,
        author: { "@type": "Person", name: perspective.author, url: `${brand.siteUrl}/a-propos` },
        publisher: { "@id": `${brand.publisherUrl}/#organization` },
        about: { "@id": `${brand.siteUrl}/#brand` },
        mainEntityOfPage: { "@id": `${articleUrl}#webpage` },
        isPartOf: { "@id": `${brand.siteUrl}/#website` },
        associatedMedia: {
          "@type": "DigitalDocument",
          name: `${brand.name} Perspectives · N° ${perspective.edition}`,
          url: `${brand.siteUrl}${perspective.pdf}`,
          encodingFormat: "application/pdf",
          inLanguage: "fr",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${brand.siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Journal", item: `${brand.siteUrl}/journal` },
          { "@type": "ListItem", position: 3, name: perspective.title, item: articleUrl },
        ],
      },
    ],
  };

  return (
    <PageShell contentLocale="fr">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }}
      />
      <article lang="fr">
        <header className="band pb-8 pt-7 sm:pb-10 sm:pt-10">
          <nav aria-label="Fil d’Ariane" className="text-xs text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:text-foreground">
                  Accueil
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/journal" className="hover:text-foreground">
                  Journal
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Perspectives · N° 01</li>
            </ol>
          </nav>
          <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.6875rem] font-semibold uppercase tracking-[0.13em] sm:mt-10">
            <span className="text-accent">Perspectives · N° 01</span>
            <span className="text-muted-foreground">Performance opérationnelle</span>
          </div>
          <h1 className="mt-5 max-w-[21ch] font-display text-[clamp(2.35rem,5.3vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.055em] text-foreground">
            Du temps gagné
            <br className="hidden sm:block" /> à la{" "}
            <span className="text-accent">valeur créée.</span>
          </h1>
          <p className="mt-5 max-w-[60ch] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {perspective.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-border pt-5">
            <p className="text-xs leading-6">
              <span className="font-semibold text-foreground">{perspective.author}</span>
              <span className="ml-2 text-muted-foreground">{perspective.authorRole}</span>
            </p>
            <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
              <time dateTime={perspective.editionDate}>{perspective.editionLabel}</time>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                {perspectiveReadingMinutes} min de lecture
              </span>
            </div>
            <a
              href={perspective.pdf}
              download
              className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-foreground underline-offset-4 hover:text-accent hover:underline sm:ml-auto"
            >
              <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
              Télécharger le PDF<span className="text-muted-foreground">· 4 pages</span>
            </a>
          </div>
        </header>

        <div className="band">
          <section aria-labelledby="takeaways-title" className="perspective-summary">
            <h2 id="takeaways-title" className="field-label text-accent">
              L’essentiel en 30 secondes
            </h2>
            <ol className="mt-5 grid gap-5 sm:grid-cols-3 sm:gap-7">
              {perspective.takeaways.map((takeaway, index) => (
                <li
                  key={takeaway}
                  className="flex gap-3 text-sm leading-6 text-foreground/90 sm:block"
                >
                  <span
                    className="font-mono text-xs text-accent sm:mb-3 sm:block"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                  {takeaway}
                </li>
              ))}
            </ol>
            <a
              href="#texte-tribune"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-accent hover:underline underline-offset-4"
            >
              Lire la tribune complète <span aria-hidden="true">↓</span>
            </a>
          </section>
        </div>

        <div className="band pt-8 sm:pt-12">
          <details className="mb-6 rounded-2xl border border-border p-5 lg:hidden">
            <summary className="cursor-pointer text-sm font-semibold text-foreground">
              Dans cette tribune
            </summary>
            <nav aria-label="Sommaire de la tribune">
              <ContentsLinks />
            </nav>
          </details>
          <div className="perspective-reading-layout">
            <aside className="hidden lg:block">
              <nav aria-label="Sommaire de la tribune" className="sticky top-28">
                <p className="field-label text-muted-foreground">Dans cette tribune</p>
                <ContentsLinks />
                <a
                  href={perspective.pdf}
                  download
                  className="mt-6 inline-flex min-h-11 items-center gap-2 border-t border-border pt-5 text-xs font-semibold text-foreground hover:text-accent"
                >
                  <ArrowDownToLine aria-hidden="true" className="h-4 w-4" />
                  {perspective.pdfLabel}
                </a>
              </nav>
            </aside>

            <div className="perspective-reading" id="texte-tribune">
              <p className="perspective-lead">{perspective.introduction}</p>
              {openingParagraphs.map((paragraph) => (
                <Paragraph key={paragraph.text} paragraph={paragraph} />
              ))}
              <BenefitsFigure />
              {perspectiveSections.map((section, index) => (
                <section
                  key={section.id}
                  aria-labelledby={section.id}
                  className="perspective-section"
                >
                  <p className="perspective-section-number" aria-hidden="true">
                    0{index + 1}
                  </p>
                  <h2 id={section.id}>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <Paragraph key={paragraph.text} paragraph={paragraph} />
                  ))}
                  {index === 0 && <TransformationFigure />}
                </section>
              ))}

              <section className="perspective-sources" aria-labelledby="sources">
                <h2 id="sources">Sources et repères de lecture</h2>
                <ol className="mt-6 grid gap-5">
                  {perspectiveSources.map((source) => (
                    <li key={source.id} id={`source-${source.id}`} className="flex gap-3">
                      <span className="shrink-0 font-mono text-xs text-forest">[{source.id}]</span>
                      <div>
                        {"url" in source ? (
                          <a
                            href={source.url}
                            className="font-semibold underline decoration-ivory-border underline-offset-4 hover:decoration-current"
                          >
                            {source.title}
                          </a>
                        ) : (
                          <span className="font-semibold">{source.title}</span>
                        )}
                        <p>{source.details}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-6">
                  Tribune {brand.name} · {perspective.editionLabel}. Les analyses et prises de
                  position sont celles de {brand.name} ; les publications citées restent la
                  propriété de leurs auteurs.
                </p>
              </section>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ivory-border pt-6">
                <div>
                  <p className="!mb-0 !text-sm font-semibold">{perspective.author}</p>
                  <p className="!mb-0 !text-xs text-ivory-muted">{perspective.authorRole}</p>
                </div>
                <a
                  href={perspective.pdf}
                  download
                  className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-forest hover:underline underline-offset-4"
                >
                  <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                  Conserver la tribune · PDF
                </a>
              </div>
            </div>
          </div>
        </div>

        <section className="band pt-10 sm:pt-14" aria-labelledby="perspective-contact-title">
          <div className="rounded-3xl border border-border bg-forest p-7 sm:p-10 lg:ml-[260px]">
            <p className="field-label text-accent">Et dans votre entreprise ?</p>
            <h2
              id="perspective-contact-title"
              className="display-2 mt-5 max-w-[24ch] text-foreground"
            >
              Quel processus vous fait encore perdre du temps ?
            </h2>
            <p className="mt-5 max-w-[55ch] text-sm leading-7 text-foreground/75">
              Partons d’un reporting, d’une demande client ou d’un dossier concret pour identifier
              la première amélioration utile.
            </p>
            <Link to="/contact" className="cta-pill mt-6">
              Parler de votre opération
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <div className="mt-5">
              <Link
                to="/methode"
                className="inline-flex min-h-11 items-center text-xs text-foreground/75 underline underline-offset-4 hover:text-foreground"
              >
                Découvrir notre approche
              </Link>
            </div>
          </div>
        </section>
        <div className="band pt-8">
          <Link
            to="/journal"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Retour au Journal
          </Link>
        </div>
      </article>
    </PageShell>
  );
}
