import type { Metadata } from "next";
import { SITE_META, pickText } from "@/data/content";
import type { Locale } from "@/data/types";

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const brand = pickText(SITE_META.brandName, locale);
  const fullTitle = path === "" ? `${brand} | ${title}` : `${title} | ${brand}`;
  const canonical = `/${locale}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical,
      languages: {
        en: `/en${path}`,
        ar: `/ar${path}`,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: brand,
      locale: locale === "ar" ? "ar_AR" : "en_US",
      type: "website",
      images: [
        {
          url: "/brand/amal-logo-cream.png",
          width: 1024,
          height: 1024,
          alt: brand,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/brand/amal-logo-cream.png"],
    },
  };
}
