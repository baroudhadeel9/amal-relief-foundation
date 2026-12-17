import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/BrandIcons";
import { PageHeader } from "@/components/PageHeader";
import { UpdatesExplorer } from "@/components/UpdatesExplorer";
import { SITE_META, UPDATES_AND_EVENTS } from "@/data/content";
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
    path: "/updates",
    title: locale === "ar" ? "التحديثات والفعاليات" : "Updates & Events",
    description:
      locale === "ar"
        ? "الفعاليات الرسمية المنشورة والتوثيقات الميدانية لمؤسسة أمل للإغاثة والتجديد."
        : "Verified events, field video dispatches, and active fundraising updates published by Amal Relief and Renewal Foundation.",
  });
}

export default async function UpdatesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "ar" ? "ar" : "en";

  return (
    <>
      <PageHeader
        eyebrow={locale === "ar" ? "الأخبار والفعاليات" : "News, Events & Dispatches"}
        title={
          locale === "ar"
            ? "الفعاليات والتحديثات الموثقة"
            : "Published Updates & Events"
        }
        subtitle={
          locale === "ar"
            ? "تُعرض هنا فقط الفعاليات والحملات والتوثيقات الميدانية المنشورة رسمياً دون أي مقالات مختلقة."
            : "Featuring only verified events, fundraising announcements, and field dispatches published by Amal Relief and Renewal Foundation."
        }
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <UpdatesExplorer items={UPDATES_AND_EVENTS} locale={locale} />

          <div className="mt-12 rounded-xl border border-sand-border bg-cream p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <h2 className="text-lg font-bold text-forest">
                {locale === "ar"
                  ? "تحديثات يومية ومبادرات قادمة"
                  : "Ongoing Field Updates & Upcoming Events"}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-charcoal/85">
                {locale === "ar"
                  ? "يتم الإعلان عن الفعاليات المجتمعية الإضافية فور تأكيد مواعيدها، كما تُنشر التحديثات الميدانية المستمرة عبر حساب إنستغرام الرسمي للمؤسسة."
                  : "Additional community fundraising events are announced as scheduled, and ongoing field dispatches are shared directly on Amal’s official Instagram."}
              </p>
            </div>
            <a
              href={SITE_META.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-deep sm:mt-0"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>{SITE_META.social.instagramHandle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
