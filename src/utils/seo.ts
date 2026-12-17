import { Metadata } from "next";

interface SEOProps {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  noIndex?: boolean;
}

const DEFAULT_METADATA = {
  siteName: "XPERNEX",
  titleTemplate: "%s | XPERNEX - Intelligent Technology. Real Business Impact.",
  defaultTitle: "XPERNEX | Intelligent Technology. Real Business Impact.",
  defaultDescription: "XPERNEX helps businesses modernize their operations through AI-powered software, intelligent automation, custom applications, and connected digital infrastructure.",
  siteUrl: "https://xpernex.com",
  defaultOgImage: "/og-image.jpg"
};

export function getSEOMetadata({
  title,
  description,
  path,
  ogImage = DEFAULT_METADATA.defaultOgImage,
  noIndex = false
}: SEOProps): Metadata {
  const url = `${DEFAULT_METADATA.siteUrl}${path}`;
  const displayTitle = title 
    ? `XPERNEX | ${title}` 
    : DEFAULT_METADATA.defaultTitle;

  return {
    title: displayTitle,
    description: description || DEFAULT_METADATA.defaultDescription,
    alternates: {
      canonical: url,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: displayTitle,
      description: description || DEFAULT_METADATA.defaultDescription,
      url,
      siteName: DEFAULT_METADATA.siteName,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title || DEFAULT_METADATA.siteName,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: displayTitle,
      description: description || DEFAULT_METADATA.defaultDescription,
      images: [ogImage],
      creator: "@xpernex",
    },
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
    metadataBase: new URL(DEFAULT_METADATA.siteUrl),
  };
}

// Helper to render organization schema JSON-LD
export function getOrgSchemaJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "XPERNEX",
    "url": "https://xpernex.com",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-98764-67697",
      "contactType": "customer service",
      "email": "xpernex@gmail.com",
      "availableLanguage": "English"
    }
  };
}
