import { createFileRoute, Link } from "@tanstack/react-router";
import { BarChart3, Database, Zap } from "lucide-react";

import { HeroCover, PageShell } from "@/components/site/PageShell";
import { expertiseByLocale, expertisePageByLocale } from "@/content/expertise";
import { useI18n } from "@/lib/i18n-context";
import { getInitialLocale } from "@/lib/locale";
import { pageHead } from "@/lib/seo";

const expertiseIcons = { zap: Zap, database: Database, chart: BarChart3 } as const;

export const Route = createFileRoute("/work")({
  loader: async () => ({ locale: await getInitialLocale() }),
  head: ({ loaderData }) => pageHead("/work", loaderData?.locale ?? "fr"),
  component: WorkPage,
});

function WorkPage() {
  const { locale } = useI18n();
  const expertise = expertiseByLocale[locale];
  const workPage = expertisePageByLocale[locale];

  return (
    <PageShell>
      <HeroCover
        title={[workPage.title]}
        body={workPage.body}
        image={{ src: "/images/editorial/office-desk.webp", alt: workPage.mediaAlt }}
      />

      <section className="band pt-12 sm:pt-16">
        <h2 className="display-3 text-foreground">{workPage.expertiseTitle}</h2>
        <p className="mt-3 max-w-[64ch] text-[0.875rem] leading-6 text-muted-foreground">
          {workPage.expertiseIntro}
        </p>
        <ul className="mt-6 grid gap-4">
          {expertise.map((item) => {
            const Icon = expertiseIcons[item.icon];
            return (
              <li
                key={item.id}
                id={item.id}
                className="surface-card grid scroll-mt-24 gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.5fr] lg:gap-10"
              >
                <div>
                  <Icon aria-hidden="true" className="h-5 w-5 text-accent" />
                  <h3 className="display-3 mt-4 text-foreground">{item.title}</h3>
                  <p className="mt-3 font-semibold leading-6 text-foreground">{item.statement}</p>
                  <p className="mt-3 max-w-[54ch] text-[0.875rem] leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                  <p className="mt-4 max-w-[54ch] border-t border-border pt-4 text-[0.875rem] font-semibold leading-6 text-foreground">
                    {item.principle}
                  </p>
                </div>
                <dl className="rule-list border-t border-border lg:border-t-0">
                  {item.capabilities.map((capability) => (
                    <div key={capability.name} className="py-3 lg:first:pt-0">
                      <dt className="font-display text-sm font-bold text-foreground">
                        {capability.name}
                      </dt>
                      <dd className="mt-1 max-w-[68ch] text-[0.8125rem] leading-6 text-muted-foreground">
                        {capability.description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="band pt-12 sm:pt-16">
        <div className="surface-card p-6 sm:p-8">
          <h2 className="display-3 max-w-[32ch] text-foreground">{workPage.reporting.title}</h2>
          <p className="mt-4 max-w-[60ch] text-[0.875rem] leading-6 text-muted-foreground">
            {workPage.reporting.body}
          </p>
          <Link
            to="/realisations"
            hash="reporting-operations"
            className="cta-ghost mt-4 text-foreground"
          >
            {workPage.reporting.link}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
