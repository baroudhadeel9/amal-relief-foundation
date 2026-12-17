import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { PRIVACY_POLICY_CONTENT, SITE_META, pickText } from "@/data/content";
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
    path: "/privacy-policy",
    title: pickText(PRIVACY_POLICY_CONTENT.title, locale),
    description:
      locale === "ar"
        ? "سياسة الخصوصية وحماية بيانات المتبرعين والداعمين لمؤسسة أمل للإغاثة والتجديد."
        : "Privacy Policy protecting donor, volunteer, and visitor data at Amal Relief and Renewal Foundation.",
  });
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "ar" ? "ar" : "en";

  return (
    <>
      <PageHeader
        eyebrow={pickText(PRIVACY_POLICY_CONTENT.lastUpdated, locale)}
        title={pickText(PRIVACY_POLICY_CONTENT.title, locale)}
        subtitle={pickText(SITE_META.brandName, locale)}
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 rounded-2xl border border-sand-border bg-white p-6 sm:p-10">
            <p className="text-base leading-relaxed text-charcoal/90 sm:text-lg">
              {pickText(PRIVACY_POLICY_CONTENT.intro, locale)}
            </p>

            {PRIVACY_POLICY_CONTENT.sections.map((section) => (
              <section
                key={section.heading.en}
                className="space-y-3 border-t border-sand-border pt-6"
              >
                <h2 className="text-xl font-bold text-forest">
                  {pickText(section.heading, locale)}
                </h2>

                {section.paragraphs[locale].map((p, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-charcoal/90">
                    {p}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="list-disc space-y-1.5 ps-5 text-base leading-relaxed text-charcoal/90">
                    {section.bullets[locale].map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.afterBullets && (
                  <p className="text-base leading-relaxed text-charcoal/90">
                    {pickText(section.afterBullets, locale)}
                  </p>
                )}
              </section>
            ))}

            <div className="border-t border-sand-border pt-6 text-sm">
              <a
                href={`mailto:${SITE_META.emails.general}`}
                className="font-semibold text-forest hover:underline underline-offset-4"
              >
                {SITE_META.emails.general}
              </a>
              <span className="mx-3 text-sand-border">|</span>
              <Link
                href={`/${locale}/legal-transparency`}
                className="font-semibold text-forest hover:underline underline-offset-4"
              >
                {locale === "ar"
                  ? "الإشعار القانوني والشفافية"
                  : "Legal & Transparency Notice"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
