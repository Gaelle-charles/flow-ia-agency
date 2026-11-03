import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/site/PageShell";
import { PerspectiveFeature } from "@/components/site/PerspectiveFeature";
import { useLocalizedContent } from "@/content/localized-content";
import { useI18n } from "@/lib/i18n-context";
import { getInitialLocale } from "@/lib/locale";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/journal")({
  loader: async () => ({ locale: await getInitialLocale() }),
  head: ({ loaderData }) => pageHead("/journal", loaderData?.locale ?? "fr"),
  component: JournalPage,
});

function JournalPage() {
  const { journalEntries, journalPage } = useLocalizedContent();
  const { locale } = useI18n();

  return (
    <PageShell>
      <header className="band pb-8 pt-10 sm:pb-10 sm:pt-16">
        <p className="field-label text-accent">{journalPage.introEyebrow}</p>
        <h1 className="display-1 mt-5 max-w-[22ch] text-foreground">{journalPage.introTitle}</h1>
        <p className="mt-5 max-w-[60ch] text-sm leading-7 text-muted-foreground sm:text-base">
          {journalPage.introBody}
        </p>
      </header>

      <section className="band" aria-label="Perspectives">
        <PerspectiveFeature />
      </section>

      <section className="band pt-12 sm:pt-16" aria-labelledby="field-notes-title">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3 border-t border-border pt-7">
          <h2 id="field-notes-title" className="display-3 text-foreground">
            {locale === "fr" ? "Depuis le terrain" : "From the field"}
          </h2>
          <p className="text-xs text-muted-foreground">
            {locale === "fr"
              ? "Pilotes, mesures et apprentissages"
              : "Pilots, measurements and lessons learned"}
          </p>
        </div>
        {journalEntries.map((entry) => (
          <article
            key={entry.id}
            className="rounded-[1.5rem] border border-border bg-card p-5 sm:p-7 lg:p-9"
          >
            <p className="text-[0.8125rem] font-semibold text-accent">
              {entry.statusLabels.join(" · ")}
            </p>
            <h3 className="display-3 mt-5 max-w-4xl text-balance text-foreground">{entry.title}</h3>
            <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
              {entry.intro}
            </p>

            <dl className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
              {entry.metrics.map((metric) => (
                <div key={metric.label} className="bg-secondary p-5 sm:p-6">
                  <dt className="text-sm leading-6 text-muted-foreground">{metric.label}</dt>
                  <dd className="mt-3 text-2xl font-black tracking-[-0.03em] text-foreground">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <div className="rounded-3xl border border-border bg-secondary/45 p-6">
                <p className="field-label">{journalPage.lesson}</p>
                <p className="mt-5 text-base leading-7 text-foreground">{entry.lesson}</p>
              </div>
              <div className="rounded-3xl border border-border p-6">
                <p className="field-label text-muted-foreground">{journalPage.limitation}</p>
                <p className="mt-5 text-base leading-7 text-muted-foreground">{entry.disclaimer}</p>
              </div>
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}
