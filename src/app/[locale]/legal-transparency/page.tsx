import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { LEGAL_TRANSPARENCY_CONTENT, SITE_META, pickText } from "@/data/content";
import type { Locale } from "@/data/types";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "ar" ? "ar" : "en";
  return buildPageMetadata({
    locale,
    path: "/legal-transparency",
    title: pickText(LEGAL_TRANSPARENCY_CONTENT.title, locale),
    description:
      locale === "ar"
        ? "إشعار الشفافية والقانون لمؤسسة أمل للإغاثة والتجديد."
        : "Legal & Transparency Notice from Amal Relief and Renewal Foundation (EIN 39-5151536).",
  });
}

export default async function LegalTransparencyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "ar" ? "ar" : "en";

  return (
    <>
      <PageHeader
        eyebrow={`501(c)(3) · EIN ${SITE_META.ein}`}
        title={pickText(LEGAL_TRANSPARENCY_CONTENT.title, locale)}
        subtitle={pickText(SITE_META.brandName, locale)}
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 rounded-2xl border border-sand-border bg-white p-6 sm:p-10">
            {LEGAL_TRANSPARENCY_CONTENT.paragraphs[locale].map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-charcoal/90 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}

            <div className="border-t border-sand-border pt-6 text-sm text-muted">
              <Link
                href={`/${locale}/privacy-policy`}
                className="font-semibold text-forest hover:underline underline-offset-4"
              >
                {locale === "ar" ? "اطلع على سياسة الخصوصية" : "View Privacy Policy"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
