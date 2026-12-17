import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { ABOUT_CONTENT, SITE_META, pickText } from "@/data/content";
import { UI_STRINGS } from "@/data/i18n";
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
    path: "/about",
    title: locale === "ar" ? "من نحن" : "About Us",
    description: pickText(ABOUT_CONTENT.subtitle, locale),
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "ar" ? "ar" : "en";
  const basePrefix = `/${locale}`;

  return (
    <>
      <PageHeader
        eyebrow={pickText(ABOUT_CONTENT.eyebrow, locale)}
        title={pickText(ABOUT_CONTENT.title, locale)}
        subtitle={pickText(ABOUT_CONTENT.subtitle, locale)}
        aside={
          <div className="flex items-center gap-4 rounded-xl border border-sand-border bg-white p-4 shadow-xs">
            <Image
              src="/brand/amal-logo-cream.png"
              alt={pickText(SITE_META.brandName, locale)}
              width={72}
              height={72}
              className="h-18 w-18 shrink-0 rounded-md border border-sand-border object-contain"
            />
            <div className="text-sm">
              <p className="font-bold text-forest">
                {pickText(SITE_META.brandName, locale)}
              </p>
              <p className="mt-1 text-xs font-semibold text-sage">
                EIN {SITE_META.ein} · 501(c)(3)
              </p>
            </div>
          </div>
        }
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Sticky Executive Brief Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6 rounded-xl border border-sand-border bg-white p-6 shadow-xs">
                <h2 className="border-b border-sand-border pb-3 text-lg font-bold text-forest">
                  {pickText(ABOUT_CONTENT.executiveBriefTitle, locale)}
                </h2>
                <dl className="space-y-4">
                  {ABOUT_CONTENT.executiveBriefItems.map((item) => (
                    <div key={item.label.en}>
                      <dt className="text-xs font-bold tracking-wider uppercase text-sage">
                        {pickText(item.label, locale)}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-charcoal">
                        {pickText(item.value, locale)}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="border-t border-sand-border pt-4">
                  <Link
                    href={`${basePrefix}/legal-transparency`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline underline-offset-4"
                  >
                    <FileText className="h-4 w-4 text-sage" aria-hidden="true" />
                    <span>{pickText(UI_STRINGS.footer.legal, locale)}</span>
                  </Link>
                </div>
              </div>
            </aside>

            {/* Editorial Narrative */}
            <div className="space-y-12 lg:col-span-8">
              <EditorialReveal className="space-y-4">
                <h2 className="text-2xl font-extrabold tracking-tight text-forest sm:text-3xl">
                  {pickText(ABOUT_CONTENT.overviewTitle, locale)}
                </h2>
                {ABOUT_CONTENT.overviewParagraphs[locale].map((p, idx) => (
                  <p
                    key={idx}
                    className="max-w-3xl text-base leading-relaxed text-charcoal/90 sm:text-lg"
                  >
                    {p}
                  </p>
                ))}
              </EditorialReveal>

              <EditorialReveal className="space-y-4 border-t border-sand-border pt-10">
                <h2 className="text-2xl font-extrabold tracking-tight text-forest sm:text-3xl">
                  {pickText(ABOUT_CONTENT.backgroundTitle, locale)}
                </h2>
                {ABOUT_CONTENT.backgroundParagraphs[locale].map((p, idx) => (
                  <p
                    key={idx}
                    className="max-w-3xl text-base leading-relaxed text-charcoal/90 sm:text-lg"
                  >
                    {p}
                  </p>
                ))}
              </EditorialReveal>

              <EditorialReveal className="rounded-xl border border-forest/20 bg-sage-wash p-6 sm:p-8">
                <p className="text-xs font-bold tracking-wider uppercase text-forest">
                  {pickText(ABOUT_CONTENT.visionBoxTitle, locale)}
                </p>
                <p className="mt-3 text-lg font-medium leading-relaxed text-charcoal">
                  {pickText(ABOUT_CONTENT.visionBoxText, locale)}
                </p>
              </EditorialReveal>

              <EditorialReveal className="space-y-6 border-t border-sand-border pt-10">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight text-forest sm:text-3xl">
                    {pickText(ABOUT_CONTENT.principlesTitle, locale)}
                  </h2>
                  <p className="mt-2 text-base text-muted">
                    {pickText(ABOUT_CONTENT.principlesIntro, locale)}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {ABOUT_CONTENT.principles.map((pr) => (
                    <div
                      key={pr.title.en}
                      className="rounded-xl border border-sand-border bg-white p-5"
                    >
                      <h3 className="flex items-center gap-2 text-base font-bold text-forest">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-sage"
                          aria-hidden="true"
                        />
                        <span>{pickText(pr.title, locale)}</span>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                        {pickText(pr.description, locale)}
                      </p>
                    </div>
                  ))}
                </div>
              </EditorialReveal>

              <EditorialReveal className="space-y-4 border-t border-sand-border pt-10">
                <h2 className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tight text-forest sm:text-3xl">
                  <ShieldCheck className="h-6 w-6 text-sage" aria-hidden="true" />
                  <span>{pickText(ABOUT_CONTENT.governanceTitle, locale)}</span>
                </h2>
                <p className="max-w-3xl text-base leading-relaxed text-charcoal/90 sm:text-lg">
                  {pickText(ABOUT_CONTENT.governanceText, locale)}
                </p>

                <div className="rounded-lg border border-sand-border bg-cream p-4 text-sm text-charcoal/85">
                  {pickText(ABOUT_CONTENT.publishedGapNote, locale)}
                </div>

                <div className="flex flex-wrap gap-4 pt-3">
                  <Link
                    href={`${basePrefix}/our-work`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-deep"
                  >
                    <span>
                      {locale === "ar" ? "استكشف مبادراتنا" : "Explore Our Work"}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href={`${basePrefix}/contact`}
                    className="inline-flex min-h-[44px] items-center rounded-md border border-sand-border bg-white px-5 py-2.5 text-sm font-semibold text-forest hover:bg-cream"
                  >
                    {locale === "ar" ? "تواصل معنا" : "Contact Us"}
                  </Link>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
