import type { Metadata } from "next";
import { SITE_CONFIG } from "./site-config";

export interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
}

export function constructMetadata({
  title,
  description,
  path = "/",
  keywords = [
    "Custom Web Application Development",
    "SaaS Engineering Agency",
    "Next.js Enterprise Agency",
    "Generative Engine Optimization",
    "GEO Agency",
    "Answer Engine Optimization",
    "AEO Agency",
    "Technical SEO Engineering",
    "Conversion Copywriting",
    "Full-Stack E-commerce Development",
  ],
  ogImage = SITE_CONFIG.logo,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_CONFIG.url}${cleanPath === "/" ? "" : cleanPath}`;

  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title,
    description,
    keywords,
    authors: [{ name: SITE_CONFIG.founder.name, url: SITE_CONFIG.founder.linkedin }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.legalName,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    category: "technology",
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceSchemaItem {
  id: string;
  name: string;
  description: string;
  serviceType: string;
}

export function buildHomeSchemaGraph({
  breadcrumbs,
  faqs,
  services,
}: {
  breadcrumbs: BreadcrumbItem[];
  faqs: FAQItem[];
  services: ServiceSchemaItem[];
}) {
  const baseUrl = SITE_CONFIG.url;

  const organizationNode = {
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: baseUrl,
    logo: {
      "@type": "ImageObject",
      "@id": `${baseUrl}/#logo`,
      url: `${baseUrl}${SITE_CONFIG.logo}`,
      contentUrl: `${baseUrl}${SITE_CONFIG.logo}`,
      caption: SITE_CONFIG.name,
    },
    founder: {
      "@type": "Person",
      "@id": `${baseUrl}/#founder`,
      name: SITE_CONFIG.founder.name,
      jobTitle: SITE_CONFIG.founder.role,
      sameAs: [SITE_CONFIG.founder.linkedin],
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: SITE_CONFIG.contact.email,
        contactType: "sales",
        areaServed: ["US", "GB", "AE", "SA", "EU"],
        availableLanguage: ["English"],
      },
    ],
    sameAs: [SITE_CONFIG.socials.linkedin, SITE_CONFIG.socials.instagram],
  };

  const professionalServiceNode = {
    "@type": "ProfessionalService",
    "@id": `${baseUrl}/#professional-service`,
    name: `${SITE_CONFIG.name} — Enterprise Web Engineering, SEO, GEO & AEO Agency`,
    url: baseUrl,
    image: `${baseUrl}${SITE_CONFIG.logo}`,
    description:
      "RankStack is an enterprise digital engineering and AI search optimization agency specializing in custom Next.js/Node.js SaaS applications, headless e-commerce, Technical SEO, Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), and conversion copywriting.",
    priceRange: "$$$",
    email: SITE_CONFIG.contact.email,
    parentOrganization: { "@id": `${baseUrl}/#organization` },
    areaServed: SITE_CONFIG.markets.map((country) => ({
      "@type": "Country",
      name: country,
    })),
    knowsAbout: [
      "Custom Web Application Development",
      "SaaS Architecture",
      "Next.js App Router",
      "React Server Components",
      "Node.js & Cloud Architecture",
      "Full-Stack E-Commerce Development",
      "Technical Search Engine Optimization (SEO)",
      "Generative Engine Optimization (GEO)",
      "Answer Engine Optimization (AEO)",
      "JSON-LD Entity Schema Engineering",
      "Strategic Content Writing & B2B Conversion Copywriting",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Enterprise Engineering & Search Optimization Services",
      itemListElement: services.map((svc, idx) => ({
        "@type": "Offer",
        position: idx + 1,
        itemOffered: {
          "@type": "Service",
          "@id": `${baseUrl}/#service-${svc.id}`,
          name: svc.name,
          serviceType: svc.serviceType,
          description: svc.description,
          provider: { "@id": `${baseUrl}/#organization` },
        },
      })),
    },
  };

  const webSiteNode = {
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.tagline,
    publisher: { "@id": `${baseUrl}/#organization` },
    inLanguage: "en-US",
  };

  const webPageNode = {
    "@type": "WebPage",
    "@id": `${baseUrl}/#webpage`,
    url: baseUrl,
    name: "RankStack | Enterprise Web App Dev, Technical SEO, GEO & AEO Agency",
    isPartOf: { "@id": `${baseUrl}/#website` },
    about: { "@id": `${baseUrl}/#professional-service` },
    breadcrumb: { "@id": `${baseUrl}/#breadcrumb` },
    inLanguage: "en-US",
  };

  const breadcrumbNode = {
    "@type": "BreadcrumbList",
    "@id": `${baseUrl}/#breadcrumb`,
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${baseUrl}${crumb.path === "/" ? "" : crumb.path}`,
    })),
  };

  const faqNode = {
    "@type": "FAQPage",
    "@id": `${baseUrl}/#faq`,
    isPartOf: { "@id": `${baseUrl}/#webpage` },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode,
      professionalServiceNode,
      webSiteNode,
      webPageNode,
      breadcrumbNode,
      faqNode,
    ],
  };
}
