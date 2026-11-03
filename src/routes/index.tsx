import { createFileRoute } from "@tanstack/react-router";

import {
  ClosingCta,
  DeliveryPanel,
  ExpertisePanel,
  FaqSection,
  FeaturedWork,
  HomeHero,
  HumanAndStats,
} from "@/components/site/HomeSections";
import { PageShell } from "@/components/site/PageShell";
import { PerspectiveFeature } from "@/components/site/PerspectiveFeature";
import { getInitialLocale } from "@/lib/locale";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  loader: async () => ({ locale: await getInitialLocale() }),
  head: ({ loaderData }) => pageHead("/", loaderData?.locale ?? "fr"),
  component: HomePage,
});

function HomePage() {
  return (
    <PageShell>
      <HomeHero />
      <section className="band pt-6 sm:pt-8" aria-label="Perspectives">
        <PerspectiveFeature />
      </section>
      <ExpertisePanel />
      <FeaturedWork />
      <HumanAndStats />
      <FaqSection />
      <DeliveryPanel />
      <ClosingCta />
    </PageShell>
  );
}
