import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, ShieldCheck } from "lucide-react";
import { InstagramIcon } from "@/components/BrandIcons";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { SITE_META, pickText } from "@/data/content";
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
    path: "/contact",
    title: locale === "ar" ? "تواصل معنا" : "Contact Us",
    description: pickText(UI_STRINGS.contactForm.intro, locale),
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "ar" ? "ar" : "en";

  return (
    <>
      <PageHeader
        eyebrow={locale === "ar" ? "التواصل المباشر" : "Direct Contact"}
        title={pickText(UI_STRINGS.contactForm.heading, locale)}
        subtitle={pickText(UI_STRINGS.contactForm.intro, locale)}
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Form Column */}
            <div className="lg:col-span-7">
              <ContactForm locale={locale} />
            </div>

            {/* Official Information Column */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-sand-border bg-white p-6 sm:p-8">
                <h2 className="text-xl font-bold text-forest">
                  {pickText(SITE_META.brandName, locale)}
                </h2>
                <p className="mt-1 text-sm font-medium text-muted">
                  {pickText(SITE_META.legalStatus, locale)}
                </p>

                <dl className="mt-6 space-y-5 border-t border-sand-border pt-6">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-bold tracking-wider uppercase text-sage">
                        {locale === "ar"
                          ? "البريد الرئيسي والمؤسِّسة"
                          : "Founder & General Inquiries"}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-charcoal">
                        <a
                          href={`mailto:${SITE_META.emails.primary}`}
                          className="break-all text-forest hover:underline underline-offset-4"
                        >
                          {SITE_META.emails.primary}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-bold tracking-wider uppercase text-sage">
                        {locale === "ar"
                          ? "الخصوصية والشؤون القانونية"
                          : "Privacy & Legal Contact"}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-charcoal">
                        <a
                          href={`mailto:${SITE_META.emails.general}`}
                          className="break-all text-forest hover:underline underline-offset-4"
                        >
                          {SITE_META.emails.general}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-bold tracking-wider uppercase text-sage">
                        {locale === "ar" ? "المقر" : "Location"}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-charcoal">
                        {pickText(SITE_META.location, locale)}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <InstagramIcon className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                    <div>
                      <dt className="text-xs font-bold tracking-wider uppercase text-sage">
                        {locale === "ar" ? "إنستغرام الرسمي" : "Official Instagram"}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold">
                        <a
                          href={SITE_META.social.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-forest hover:underline underline-offset-4"
                        >
                          <span>{SITE_META.social.instagramHandle}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-sand-border bg-cream p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <div className="text-sm leading-relaxed text-charcoal/90">
                    <p className="font-bold text-forest">
                      EIN {SITE_META.ein} · 501(c)(3)
                    </p>
                    <p className="mt-1">
                      {locale === "ar"
                        ? "مؤسسة غير سياسية وغير دينية مقرها الولايات المتحدة. الرد على الاستفسارات يتم عادةً خلال 48 ساعة."
                        : "U.S.-registered nonpolitical and nonreligious public charity. Inquiries are typically answered within 48 hours."}
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
