import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { FieldGalleryLightbox } from "@/components/FieldGalleryLightbox";
import { FieldVideoCard } from "@/components/FieldVideoCard";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import {
  GALLERY_PHOTOS,
  HOME_CONTENT,
  SITE_META,
  pickText,
} from "@/data/content";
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
    path: "/impact",
    title: locale === "ar" ? "الأثر والتوثيق الميداني" : "Impact & Stories",
    description:
      locale === "ar"
        ? "توثيق ميداني حقيقي والتزامات موثقة من عمل مؤسسة أمل للإغاثة والتجديد مع الأسر في غزة."
        : "Documented field photography, video dispatches, and verified humanitarian commitments from Amal Relief and Renewal Foundation.",
  });
}

export default async function ImpactPage({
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
        eyebrow={locale === "ar" ? "التوثيق والأثر" : "Field Documentation & Impact"}
        title={
          locale === "ar"
            ? "قصص وأنشطة حقيقية من الميدان"
            : "Real Field Activities & Verified Accountability"
        }
        subtitle={
          locale === "ar"
            ? "عملاً بمبدأ الكرامة أولاً، تشارك مؤسسة أمل توثيقاً ميدانياً صادقاً بعيداً عن الاستغلال، مع عرض الحقائق الموثقة فقط."
            : "Guided by our dignity-first principle, we share authentic field photography and video dispatches while avoiding exploitative storytelling and publishing only verified figures."
        }
      />

      {/* Featured Field Video Dispatch */}
      <section className="border-b border-sand-border bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <EditorialReveal className="space-y-4 lg:col-span-7">
              <p className="text-xs font-bold tracking-wider uppercase text-sage">
                {locale === "ar"
                  ? "توثيق ميداني مصوّر · 7 مارس 2026"
                  : "Featured Field Video · March 7, 2026"}
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-forest">
                {pickText(HOME_CONTENT.hero.videoHighlightTitle, locale)}
              </h2>
              <p className="text-base leading-relaxed text-charcoal/85 sm:text-lg">
                {locale === "ar"
                  ? "فيديو ميداني نشرته المؤسِّسة والمديرة ميادة فسيّسي يوثق توزيع الطرود الغذائية الرمضانية على الأسر في غزة ضمن المبادرة الإنسانية الرمضانية."
                  : "Filmed on the ground and published by Founder & Director Mayadah Fseisi, this dispatch documents Ramadan food parcel distribution reaching families during Amal’s seasonal relief programming."}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="https://vimeo.com/1171432138"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-sand-border bg-white px-4 py-2 text-sm font-semibold text-forest hover:border-forest hover:bg-cream"
                >
                  <span>
                    {locale === "ar"
                      ? "فتح الفيديو على Vimeo"
                      : "Open Video on Vimeo"}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href={`${basePrefix}/updates/ramadan-humanitarian-initiative-2026`}
                  className="text-sm font-semibold text-forest underline underline-offset-4"
                >
                  {locale === "ar"
                    ? "اقرأ تفاصيل المبادرة الرمضانية"
                    : "Read Ramadan Initiative Dispatch"}
                </Link>
              </div>
            </EditorialReveal>

            <div className="mx-auto w-full max-w-xs lg:col-span-5">
              <FieldVideoCard
                embedUrl="https://player.vimeo.com/video/1171432138?title=0&byline=0&portrait=0"
                title={pickText(HOME_CONTENT.hero.videoHighlightTitle, locale)}
                posterSrc="/images/ramadan-distribution-poster.jpg"
                posterAlt={pickText(HOME_CONTENT.hero.videoHighlightTitle, locale)}
                posterWidth={392}
                posterHeight={698}
                badgeText={pickText(HOME_CONTENT.hero.videoHighlightMeta, locale)}
                locale={locale}
                aspectClass="aspect-[9/15]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full Field Photography Gallery */}
      <section className="border-b border-sand-border bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-wider uppercase text-sage">
              {locale === "ar" ? "أرشيف الصور الميدانية" : "From the Ground in Gaza"}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-forest">
              {locale === "ar"
                ? "صور موثقة من المبادرات والميدان"
                : "Documented Field & Initiative Photography"}
            </h2>
            <p className="mt-3 text-base text-charcoal/85">
              {locale === "ar"
                ? "اضغط على أي صورة لعرضها بالحجم الكامل مع الوصف الموثق."
                : "Select any photograph to inspect it in full view with its verified field context."}
            </p>
          </div>

          <div className="mt-10">
            <FieldGalleryLightbox photos={GALLERY_PHOTOS} locale={locale} />
          </div>
        </div>
      </section>

      {/* Verified Metrics & Transparency Band */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-sand-border bg-white p-6 sm:p-10">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-forest" aria-hidden="true" />
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-forest">
                  {pickText(HOME_CONTENT.verifiedFacts.title, locale)}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {pickText(HOME_CONTENT.verifiedFacts.subtitle, locale)}
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOME_CONTENT.verifiedFacts.items.map((item) => (
                <div
                  key={item.label.en}
                  className="rounded-xl border border-sand-border bg-cream/60 p-5"
                >
                  <p className="text-2xl font-extrabold text-forest sm:text-3xl">
                    {pickText(item.value, locale)}
                  </p>
                  <p className="mt-2 text-sm font-bold text-charcoal">
                    {pickText(item.label, locale)}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {pickText(item.note, locale)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-sand-border pt-6 text-sm">
              <p className="text-muted">
                {locale === "ar"
                  ? "لمتابعة التقارير والتحديثات الميدانية المستمرة، تفضلوا بمتابعة حسابنا الرسمي على إنستغرام."
                  : "Ongoing day-to-day updates and community dispatches are shared on our official Instagram channel."}
              </p>
              <a
                href={SITE_META.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 font-bold text-forest hover:underline underline-offset-4"
              >
                <span>{SITE_META.social.instagramHandle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
