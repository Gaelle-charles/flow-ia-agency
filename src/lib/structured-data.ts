type BrandIdentity = {
  name: string;
  siteUrl: string;
  legalName: string;
  publisherUrl: string;
  siren: string;
};

type PageIdentity = { path: string; title: string; description: string };
type NavigationItem = { to: string; label: string };

export function createSiteGraph(
  brand: BrandIdentity,
  locale: "fr" | "en",
  page: PageIdentity,
  navigation: readonly NavigationItem[],
) {
  const origin = brand.siteUrl.replace(/\/$/, "");
  const publisherOrigin = brand.publisherUrl.replace(/\/$/, "");
  const organizationId = `${publisherOrigin}/#organization`;
  const brandId = `${origin}/#brand`;
  const websiteId = `${origin}/#website`;
  const pageUrl = new URL(page.path, `${origin}/`);
  pageUrl.search = "";
  pageUrl.hash = "";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: brand.legalName,
        legalName: brand.legalName,
        url: `${publisherOrigin}/`,
        identifier: {
          "@type": "PropertyValue",
          propertyID: "SIREN",
          value: brand.siren.replace(/\s/g, ""),
        },
        brand: { "@id": brandId },
      },
      {
        "@type": "Brand",
        "@id": brandId,
        name: brand.name,
        url: `${origin}/`,
        logo: `${origin}/images/brand/mark.png`,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: brand.name,
        url: `${origin}/`,
        inLanguage: locale,
        publisher: { "@id": organizationId },
        about: { "@id": brandId },
        hasPart: navigation.map((item) => ({
          "@type": "WebPage",
          "@id": `${new URL(item.to, `${origin}/`).href}#webpage`,
          url: new URL(item.to, `${origin}/`).href,
          name: item.label,
        })),
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl.href}#webpage`,
        url: pageUrl.href,
        name: page.title,
        description: page.description,
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        about: { "@id": brandId },
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
