import { GOOGLE_MAPS_CID_URL, siteConfig } from "@/lib/site";

const businessId = `${siteConfig.url}/#business`;
const personId = `${siteConfig.url}/about#hector`;

/**
 * Current service area only. Athens, Oconee County, and Jackson County are
 * coming February 2027 via /athens. Do not add them here until sessions
 * are actually offered.
 *
 * Places are administrative areas, not a map pin. No GeoCoordinates: a pin
 * would point at the Woodstock mailbox or invent a storefront.
 */
const unitedStates = {
  "@type": "Country",
  name: "United States",
} as const;

const georgia = {
  "@type": "State",
  name: "Georgia",
  containedInPlace: unitedStates,
} as const;

const atlanta = {
  "@type": "City",
  name: "Atlanta",
  containedInPlace: georgia,
} as const;

const areaServed = [
  {
    "@type": "AdministrativeArea",
    name: "Metro Atlanta",
    containedInPlace: georgia,
  },
  atlanta,
  {
    "@type": "AdministrativeArea",
    name: "Buckhead, Atlanta, GA",
    containedInPlace: atlanta,
  },
  {
    "@type": "AdministrativeArea",
    name: "Midtown, Atlanta, GA",
    containedInPlace: atlanta,
  },
  {
    "@type": "City",
    name: "Sandy Springs",
    containedInPlace: georgia,
  },
  {
    "@type": "City",
    name: "Woodstock",
    containedInPlace: georgia,
  },
] as const;

const description =
  "Time Strong Health™ provides private-pay, one-on-one, in-home concierge fitness and wellness coaching for older adults in Metro Atlanta, including people living with Parkinson's and other movement challenges. Sessions take place in the client's home. There is no clinic or office to visit. This is fitness and wellness coaching, not physical therapy or medical treatment, and it is not covered by Medicare or insurance.";

function sameAs() {
  const links = [
    // Canonical Facebook page. The footer icon still uses the profile.php URL for the same page.
    "https://www.facebook.com/timestronghealth",
    "https://www.linkedin.com/company/time-strong-health-llc",
    siteConfig.bbbUrl,
    GOOGLE_MAPS_CID_URL,
  ];
  return links;
}

/**
 * Service-area business graph. ProfessionalService is a LocalBusiness subtype
 * that does not imply a gym, salon, or clinic. HealthAndBeautyBusiness is
 * attached with additionalType for the fitness-program reading.
 * No streetAddress and no GeoCoordinates: 233 Arnold Mill Rd is a mailbox,
 * not a place clients visit. The PostalAddress stays city, region, and ZIP
 * only. No openingHours: the site gives a 24–48 hour reply time, not
 * business hours. No prices and no aggregateRating.
 */
export function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        additionalType: "https://schema.org/HealthAndBeautyBusiness",
        "@id": businessId,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: `${siteConfig.url}/`,
        telephone: "+1-404-458-7169",
        email: siteConfig.email,
        image: `${siteConfig.url}/logo-wordmark.png`,
        logo: `${siteConfig.url}/logo-wordmark.png`,
        slogan: siteConfig.tagline,
        description,
        founder: { "@id": personId },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Woodstock",
          addressRegion: "GA",
          postalCode: "30188",
          addressCountry: "US",
        },
        areaServed,
        sameAs: sameAs(),
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#in-home-fitness`,
        name: "In-home fitness and wellness",
        serviceType: "In-home personal training and wellness coaching",
        provider: { "@id": businessId },
        areaServed,
        description:
          "Private-pay, one-on-one, in-home concierge fitness and wellness for older adults in Atlanta, including people living with Parkinson's and other movement challenges. Sessions take place in the client's home.",
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/concierge-fitness#service`,
        name: "Concierge fitness for older adults",
        serviceType: "Concierge in-home fitness and wellness coaching",
        url: `${siteConfig.url}/concierge-fitness`,
        provider: { "@id": businessId },
        areaServed,
        description:
          "Private-pay, one-on-one concierge fitness for older adults that comes to the client's home in Buckhead, Midtown, Sandy Springs, and Woodstock, including people living with Parkinson's and other movement challenges. There is no clinic or office to visit.",
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Hector A. Mallar, DPT, CSFS",
        jobTitle: "Founder",
        worksFor: { "@id": businessId },
        url: `${siteConfig.url}/about`,
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: `${siteConfig.url}/`,
        name: siteConfig.name,
        publisher: { "@id": businessId },
      },
    ],
  };
}

export function structuredDataJson() {
  return JSON.stringify(buildStructuredData()).replace(/</g, "\\u003c");
}

/** FAQPage for questions that are visible on the same page. Do not add this to the sitewide graph. */
export function faqPageJson(
  items: readonly { question: string; answer: string }[],
) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }).replace(/</g, "\\u003c");
}
