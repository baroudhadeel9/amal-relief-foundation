import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { UPDATES_AND_EVENTS, pickText } from "@/data/content";
import { UI_STRINGS } from "@/data/i18n";
import type { Locale } from "@/data/types";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ["en", "ar"]) {
    for (const u of UPDATES_AND_EVENTS) {
      params.push({ locale, slug: u.slug });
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
  const item = UPDATES_AND_EVENTS.find((u) => u.slug === slug);
  if (!item) return {};

  return buildPageMetadata({
    locale,
    path: `/updates/${item.slug}`,
    title: pickText(item.title, locale),
    description: pickText(item.summary, locale),
  });
}

export default async function UpdateDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === "ar" ? "ar" : "en";
  const item = UPDATES_AND_EVENTS.find((u) => u.slug === slug);

  if (!item) {
    notFound();
  }

  const basePrefix = `/${locale}`;

  return (
    <>
      <PageHeader
        eyebrow={pickText(item.categoryLabel, locale)}
        title={pickText(item.title, locale)}
        subtitle={pickText(item.summary, locale)}
      />

      <article className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sand-border pb-6">
            <Link
              href={`${basePrefix}/updates`}
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-forest hover:underline underline-offset-4"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              <span>{pickText(UI_STRINGS.backToUpdates, locale)}</span>
            </Link>

            <time
              dateTime={item.isoDate}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{pickText(item.dateLabel, locale)}</span>
            </time>
          </div>

          <div className="mt-8 space-y-8">
            {item.embed ? (
              <div className="overflow-hidden rounded-2xl border border-sand-border bg-charcoal shadow-sm">
                <div className="aspect-video w-full">
                  <iframe
                    src={item.embed.url}
                    title={pickText(item.embed.title, locale)}
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-sand-border bg-white shadow-sm">
                <Image
                  src={item.image.src}
                  alt={pickText(item.image.alt, locale)}
                  width={item.image.width}
                  height={item.image.height}
                  priority
                  className="mx-auto max-h-[560px] w-full object-contain bg-cream"
                />
              </div>
            )}

            <div className="space-y-5">
              {item.body[locale].map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-charcoal/90 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {item.externalUrl && (
              <div className="border-t border-sand-border pt-6">
                <a
                  href={item.externalUrl.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-forest px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-forest-deep"
                >
                  <span>{pickText(item.externalUrl.label, locale)}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
