import { AUTHOR, SITE } from "@/constants/site";

const APP_ID = `${SITE.url}/#app`;
const WEBSITE_ID = `${SITE.url}/#website`;

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en",
      publisher: { "@id": AUTHOR.id },
    },
    {
      "@type": "WebApplication",
      "@id": APP_ID,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      applicationCategory: "DesignApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: SITE.features,
      image: `${SITE.url}/opengraph-image.png`,
      sameAs: [SITE.repository],
      isPartOf: { "@id": WEBSITE_ID },
      author: { "@id": AUTHOR.id },
      creator: { "@id": AUTHOR.id },
    },
    {
      "@type": "Person",
      "@id": AUTHOR.id,
      name: AUTHOR.name,
      url: AUTHOR.url,
      sameAs: AUTHOR.profiles,
    },
  ],
};
