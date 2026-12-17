import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { HOME_CONTENT, PROJECTS, pickText } from "@/data/content";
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
    path: "/our-work",
    title: locale === "ar" ? "أعمالنا ومبادراتنا" : "Our Work",
    description:
      locale === "ar"
        ? "مبادرات مؤسسة أمل في غزة: مشروع صرصور، ومركز غزة التعليمي، ومبادرة زيتونة × أبطال غزة، والبرامج الرمضانية."
        : "Explore Amal Relief and Renewal Foundation's direct humanitarian initiatives in Gaza: Project Sarsour, Gaza Education Hub, Zaitona x Gaza Champions, and Ramadan relief.",
  });
}

export default async function OurWorkPage({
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
        eyebrow={locale === "ar" ? "البرامج والمبادرات" : "Programs & Initiatives"}
        title={
          locale === "ar"
            ? "أعمالنا الإنسانية المباشرة في غزة"
            : "Direct Humanitarian Work in Gaza"
        }
        subtitle={
          locale === "ar"
            ? "برامج يقودها المجتمع وتخضع للمساءلة لتوفير الغذاء والماء والمأوى والتعليم والدعم المباشر للأسر."
            : "Community-rooted, accountable initiatives delivering direct family support, education connectivity, nourishing food, and weather-resistant shelter."
        }
      />

      {/* Flagship Initiatives Alternating Editorial Rows */}
      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {PROJECTS.map((project, idx) => (
            <EditorialReveal key={project.slug} delay={idx * 0.05}>
              <article className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-sand-border bg-white p-6 sm:p-8 lg:grid-cols-12">
                <div
                  className={`lg:col-span-5 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="overflow-hidden rounded-xl border border-sand-border bg-cream">
                    <Image
                      src={project.image.src}
                      alt={pickText(project.image.alt, locale)}
                      width={project.image.width}
                      height={project.image.height}
                      loading={idx === 0 ? "eager" : "lazy"}
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="aspect-square h-auto w-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`space-y-4 lg:col-span-7 ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <p className="text-xs font-bold tracking-wider uppercase text-sage">
                    {pickText(project.shortTag, locale)}
                  </p>
                  <h2 className="text-2xl font-extrabold tracking-tight text-forest sm:text-3xl">
                    {pickText(project.name, locale)}
                  </h2>
                  <p className="text-base leading-relaxed text-charcoal/90">
                    {pickText(project.summary, locale)}
                  </p>
                  <p className="text-sm leading-relaxed text-muted">
                    {pickText(project.purpose, locale)}
                  </p>

                  <ul className="space-y-2 border-t border-sand-border pt-4">
                    {project.verifiedHighlights[locale].map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-charcoal"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    <a
                      href={project.donateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
                    >
                      <span>{pickText(project.ctaLabel, locale)}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <Link
                      href={`${basePrefix}/projects/${project.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-sand-border bg-ivory px-4 py-2.5 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-cream"
                    >
                      <span>{pickText(UI_STRINGS.learnMore, locale)}</span>
                      <ArrowRight
                        className="h-4 w-4 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </section>

      {/* Ramadan Humanitarian Initiative */}
      <section className="border-t border-sand-border bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-wider uppercase text-sage">
              {pickText(HOME_CONTENT.ramadanActivities.eyebrow, locale)}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-forest">
              {pickText(HOME_CONTENT.ramadanActivities.title, locale)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal/85">
              {pickText(HOME_CONTENT.ramadanActivities.description, locale)}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOME_CONTENT.ramadanActivities.pillars.map((pillar) => (
              <div
                key={pillar.title.en}
                className="rounded-xl border border-sand-border bg-white p-6"
              >
                <h3 className="text-lg font-bold text-forest">
                  {pickText(pillar.title, locale)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                  {pickText(pillar.description, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
