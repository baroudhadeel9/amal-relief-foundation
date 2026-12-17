import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { InitiativeCard } from "@/components/InitiativeCard";
import { PageHeader } from "@/components/PageHeader";
import { PROJECTS, SITE_META, pickText } from "@/data/content";
import { UI_STRINGS } from "@/data/i18n";
import type { Locale } from "@/data/types";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ["en", "ar"]) {
    for (const p of PROJECTS) {
      params.push({ locale, slug: p.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === "ar" ? "ar" : "en";
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};

  return buildPageMetadata({
    locale,
    path: `/projects/${project.slug}`,
    title: pickText(project.name, locale),
    description: pickText(project.summary, locale),
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === "ar" ? "ar" : "en";
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug);
  const basePrefix = `/${locale}`;

  return (
    <>
      <PageHeader
        eyebrow={pickText(project.shortTag, locale)}
        title={pickText(project.name, locale)}
        subtitle={pickText(project.summary, locale)}
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`${basePrefix}/our-work`}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-forest hover:underline underline-offset-4"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            <span>{pickText(UI_STRINGS.backToWork, locale)}</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-sand-border bg-white shadow-xs">
                <Image
                  src={project.image.src}
                  alt={pickText(project.image.alt, locale)}
                  width={project.image.width}
                  height={project.image.height}
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="aspect-square h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-8 lg:col-span-7">
              <div className="space-y-4">
                <h2 className="text-2xl font-extrabold tracking-tight text-forest">
                  {locale === "ar" ? "هدف المبادرة ونطاقها" : "Purpose & Scope"}
                </h2>
                <p className="text-lg leading-relaxed text-charcoal">
                  {pickText(project.purpose, locale)}
                </p>
                {project.details[locale].map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed text-charcoal/85"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="rounded-xl border border-sand-border bg-white p-6">
                <h3 className="text-base font-bold text-forest">
                  {locale === "ar"
                    ? "النقاط الموثقة"
                    : "Published Program Details"}
                </h3>
                <ul className="mt-4 space-y-3">
                  {project.verifiedHighlights[locale].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-charcoal"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-forest/20 bg-sage-wash p-5">
                <p className="flex items-start gap-2.5 text-sm leading-relaxed text-forest">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{pickText(project.transparencyNote, locale)}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-sand-border pt-6">
                <a
                  href={project.donateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-forest px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-forest-deep"
                >
                  <span>{pickText(project.ctaLabel, locale)}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="text-xs font-medium text-muted">
                  {pickText(UI_STRINGS.externalZeffyNote, locale)} · EIN{" "}
                  {SITE_META.ein}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-sand-border bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-forest">
            {locale === "ar"
              ? "مبادرات أخرى من مؤسسة أمل"
              : "Other Amal Initiatives"}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {otherProjects.map((other) => (
              <InitiativeCard key={other.slug} project={other} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
