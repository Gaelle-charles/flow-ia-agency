import { createFileRoute, Link } from "@tanstack/react-router";

import { HeroCover, PageShell } from "@/components/site/PageShell";
import { useLocalizedContent } from "@/content/localized-content";
import { perspective, perspectivePromoCopy } from "@/content/perspectives";
import { useI18n } from "@/lib/i18n-context";
import { getInitialLocale } from "@/lib/locale";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/methode")({
  loader: async () => ({ locale: await getInitialLocale() }),
  head: ({ loaderData }) => pageHead("/methode", loaderData?.locale ?? "fr"),
  component: MethodPage,
});

function MethodPage() {
  const { methodPage } = useLocalizedContent();
  const { locale } = useI18n();

  return (
    <PageShell>
      <HeroCover
        title={methodPage.title}
        body={methodPage.body}
        image={{ src: "/images/editorial/facade-garden.webp", alt: methodPage.mediaAlt }}
      >
        <p className="mt-4 max-w-[52ch] text-[0.875rem] leading-6 text-foreground/70">
          {methodPage.aside}
        </p>
        <Link
          to={perspective.path}
          className="mt-5 inline-flex min-h-11 max-w-[52ch] items-center gap-2 text-[0.8125rem] font-semibold text-accent underline underline-offset-4"
        >
          {perspectivePromoCopy[locale].methodLink}
          <span aria-hidden="true">→</span>
        </Link>
      </HeroCover>

      <section className="band grid gap-10 pt-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div>
          <p className="font-display text-base font-bold tracking-[-0.02em] text-foreground">
            {methodPage.methodTitle}
          </p>
          <ol className="rule-list mt-4">
            {methodPage.steps.map((step) => (
              <li key={step.id} className="py-6">
                <h2 className="font-display text-base font-bold tracking-[-0.02em] text-foreground">
                  {step.title}
                </h2>
                <p className="mt-2 max-w-[46ch] text-[0.8125rem] leading-6 text-muted-foreground">
                  {step.body}
                </p>
                <ul className="mt-3 grid gap-1 text-[0.8125rem] leading-6 text-foreground sm:grid-cols-2">
                  {step.outputs.map((output) => (
                    <li key={output} className="flex gap-2">
                      <span aria-hidden="true" className="text-accent">
                        →
                      </span>
                      {output}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div className="surface-card self-start p-6">
          <h2 className="font-display text-base font-bold tracking-[-0.02em] text-foreground">
            {methodPage.scopeTitle}
          </h2>
          <p className="mt-2 text-[0.8125rem] leading-6 text-muted-foreground">
            {methodPage.scopeBody}
          </p>
        </div>
      </section>

      <section className="band pt-10 sm:pt-14">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-10">
          <div>
            <h2 className="display-2 text-foreground">{methodPage.governanceTitle}</h2>
          </div>
          <p className="max-w-[52ch] text-[0.8125rem] leading-6 text-muted-foreground">
            {methodPage.governanceBody}
          </p>
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {methodPage.governancePrinciples.map((principle) => (
            <li key={principle.title} className="surface-card p-6">
              <h3 className="font-display text-base font-bold tracking-[-0.02em] text-foreground">
                {principle.title}
              </h3>
              <p className="mt-2 text-[0.8125rem] leading-6 text-muted-foreground">
                {principle.body}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
