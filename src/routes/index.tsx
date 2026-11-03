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
      <ExpertisePanel />
      <FeaturedWork />
      <HumanAndStats />
      <FaqSection />
      <DeliveryPanel />
      <ClosingCta />
    </PageShell>
  );
}
