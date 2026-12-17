import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/MotionPrimitives";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_META, pickText } from "@/data/content";
import type { Locale } from "@/data/types";
import "../globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ar" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "ar" ? "ar" : "en";
  const brand = pickText(SITE_META.brandName, locale);

  return {
    metadataBase: new URL("https://amal-relief-and-renewal-foundation.com"),
    title: {
      default: `${brand} | ${
        locale === "ar"
          ? "إغاثة مباشرة للأسر في غزة"
          : "Direct Relief for Families in Gaza"
      }`,
      template: `%s`,
    },
    description:
      locale === "ar"
        ? "مؤسسة أمل للإغاثة والتجديد: منظمة خيرية مسجلة بموجب 501(c)(3) تقدم الغذاء والماء والمأوى والتعليم والأمل للأسر في غزة بكرامة وشفافية."
        : "Amal Relief and Renewal Foundation is a grassroots 501(c)(3) delivering food, water, shelter, education and hope to families in Gaza, with dignity and transparency.",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (rawLocale !== "en" && rawLocale !== "ar") {
    notFound();
  }
  const locale: Locale = rawLocale;
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${manrope.variable} ${ibmPlexArabic.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-ivory text-charcoal">
        <MotionProvider>
          <SiteHeader locale={locale} />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter locale={locale} />
        </MotionProvider>
      </body>
    </html>
  );
}
