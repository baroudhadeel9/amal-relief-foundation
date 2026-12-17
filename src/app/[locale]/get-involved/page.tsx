import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarHeart,
  Handshake,
  HeartHandshake,
  Share2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { PROJECTS, SITE_META, pickText } from "@/data/content";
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
    path: "/get-involved",
    title: locale === "ar" ? "شارك معنا وتبرع" : "Get Involved",
    description:
      locale === "ar"
        ? "ادعم مؤسسة أمل للإغاثة والتجديد عبر القنوات الرسمية على Zeffy أو عبر التطوع واستضافة الفعاليات والشراكة."
        : "Donate directly to Amal Relief and Renewal Foundation's verified Zeffy campaigns, volunteer, host a community fundraiser, or partner with us.",
  });
}

export default async function GetInvolvedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "ar" ? "ar" : "en";
  const basePrefix = `/${locale}`;

  const ways = [
    {
      icon: HeartHandshake,
      title: { en: "Make a Tax-Deductible Donation", ar: "تبرع معفي من الضرائب" },
      text: {
        en: "Contribute directly to the general relief fund or choose a dedicated initiative below through our official Zeffy channels.",
        ar: "ساهم مباشرة في صندوق الإغاثة العام أو اختر إحدى المبادرات المخصصة أدناه عبر قنواتنا الرسمية على Zeffy.",
      },
      cta: { en: "Donate via Zeffy", ar: "تبرع عبر Zeffy" },
      href: SITE_META.donationLinks.general,
      external: true,
    },
    {
      icon: Users,
      title: { en: "Volunteer With Our Team", ar: "تطوّع مع فريقنا" },
      text: {
        en: "Our website welcomes community members who would like to volunteer. Reach out directly via our contact page to express interest and discuss ways to help.",
        ar: "يرحب موقع المؤسسة بأفراد المجتمع الراغبين في التطوع. تواصل معنا عبر صفحة التواصل لمشاركة رغبتك ومناقشة سبل المساهمة المتاحة.",
      },
      cta: { en: "Inquire About Volunteering", ar: "استفسر عن التطوع" },
      href: `${basePrefix}/contact`,
      external: false,
    },
    {
      icon: CalendarHeart,
      title: { en: "Host a Community Fundraiser", ar: "استضف فعالية لجمع التبرعات" },
      text: {
        en: "Amal grew out of grassroots cultural gatherings, community events, and screenings. Contact us if you would like to host a community fundraiser for Gaza relief.",
        ar: "نشأت «أمل» من لقاءات ثقافية وفعاليات مجتمعية وعروض شعبية. تواصل معنا إذا كنت ترغب في استضافة فعالية مجتمعية لدعم الإغاثة في غزة.",
      },
      cta: { en: "Host a Fundraiser", ar: "نسّق فعالية مجتمعية" },
      href: `${basePrefix}/contact`,
      external: false,
    },
    {
      icon: Handshake,
      title: { en: "Partner With Amal", ar: "شارك المؤسسة في الأثر" },
      text: {
        en: "Organizations, community groups, and local allies interested in transparent collaboration are invited to connect directly with our leadership.",
        ar: "ندعو المؤسسات والمجموعات المجتمعية الراغبة في تعاون إنساني شفاف إلى التواصل المباشر مع إدارة المؤسسة.",
      },
      cta: { en: "Connect With Us", ar: "تواصل للشراكة" },
      href: `${basePrefix}/contact`,
      external: false,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow={locale === "ar" ? "ادعم الإغاثة المباشرة" : "Support & Participate"}
        title={
          locale === "ar"
            ? "طرق المشاركة ودعم الأسر في غزة"
            : "Get Involved & Support Families in Gaza"
        }
        subtitle={
          locale === "ar"
            ? "جميع روابط التبرع أدناه تحفظ الوجهات الرسمية لمؤسسة أمل للإغاثة والتجديد على منصة Zeffy. رقم التسجيل الضريبي EIN 39-5151536."
            : "All donation destinations below preserve Amal Relief and Renewal Foundation’s official Zeffy portals. U.S. 501(c)(3) EIN 39-5151536."
        }
      />

      {/* Official Zeffy Campaigns Directory */}
      <section className="border-b border-sand-border bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-wider uppercase text-sage">
              {locale === "ar" ? "قنوات التبرع الرسمية" : "Official Donation Channels"}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-forest">
              {locale === "ar"
                ? "وجّه دعمك إلى المبادرة التي تختارها"
                : "Direct your contribution to any active campaign"}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* General Organization Portal */}
            <EditorialReveal className="flex flex-col justify-between rounded-2xl border-2 border-forest bg-white p-6 sm:p-8 lg:col-span-2">
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                <div className="space-y-3 md:col-span-8">
                  <p className="text-xs font-bold tracking-wider uppercase text-sage">
                    {locale === "ar"
                      ? "الصندوق العام للمؤسسة"
                      : "General Foundation Relief Fund"}
                  </p>
                  <h3 className="text-2xl font-extrabold text-forest">
                    {pickText(SITE_META.brandName, locale)}
                  </h3>
                  <p className="text-base leading-relaxed text-charcoal/85">
                    {locale === "ar"
                      ? "يسهم التبرع العام في تمويل أولويات الإغاثة الإنسانية المباشرة للأسر في غزة حيث تشتد الحاجة."
                      : "Supports Amal’s highest-priority humanitarian relief across food assistance, water, shelter, education, and urgent family aid."}
                  </p>
                </div>
                <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
                  <a
                    href={SITE_META.donationLinks.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-forest px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-forest-deep md:w-auto"
                  >
                    <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                    <span>
                      {locale === "ar"
                        ? "تبرع عبر البوابة العامة"
                        : "Donate to General Fund"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <span className="text-xs text-muted">
                    zeffy.com/en-US/organizations/amal-relief-and-renewal-foundation
                  </span>
                </div>
              </div>
            </EditorialReveal>

            {/* Three Dedicated Initiative Zeffy Campaigns */}
            {PROJECTS.map((proj, idx) => (
              <EditorialReveal key={proj.slug} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-sand-border bg-white p-6">
                  <div>
                    <p className="text-xs font-bold tracking-wider uppercase text-sage">
                      {pickText(proj.shortTag, locale)}
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-forest">
                      {pickText(proj.name, locale)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                      {pickText(proj.summary, locale)}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-sand-border pt-4">
                    <a
                      href={proj.donateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-forest px-4 py-2 text-sm font-semibold text-white hover:bg-forest-deep"
                    >
                      <span>{pickText(proj.ctaLabel, locale)}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <Link
                      href={`${basePrefix}/projects/${proj.slug}`}
                      className="text-sm font-semibold text-forest hover:underline underline-offset-4"
                    >
                      {locale === "ar" ? "اقرأ المزيد" : "Details"}
                    </Link>
                  </div>
                </div>
              </EditorialReveal>
            ))}

            {/* Bazaar Fundraiser Card */}
            <EditorialReveal delay={0.15}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-sand-border bg-cream p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <Image
                    src="/images/ramadan-bazaar.png"
                    alt={
                      locale === "ar"
                        ? "ملصق حملة بازار دعم الأسر في غزة"
                        : "Stand with families in Gaza Bazaar Fundraiser graphic"
                    }
                    width={1080}
                    height={984}
                    loading="lazy"
                    className="h-36 w-36 shrink-0 rounded-lg border border-sand-border bg-white object-cover"
                  />
                  <div>
                    <p className="text-xs font-bold tracking-wider uppercase text-sage">
                      {locale === "ar" ? "فرصة تبرع مجتمعية" : "Fundraising Opportunity"}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-forest">
                      {locale === "ar"
                        ? "بازار دعم الأسر في غزة"
                        : "Support Families in Gaza Bazaar Fundraiser"}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                      {locale === "ar"
                        ? "تبرعوا إن استطعتم، شاركوا الحملة مع مجتمعكم، واذكروا الأسر في دعائكم."
                        : "Donate if you are able, share with your community, and keep families in your prayers."}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-sand-border pt-4">
                  <a
                    href={SITE_META.donationLinks.bazaarFundraiser}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-forest px-4 py-2 text-sm font-semibold text-white hover:bg-forest-deep"
                  >
                    <span>
                      {locale === "ar" ? "ساهم في حملة البازار" : "Get Involved in Bazaar"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Ways to Participate */}
      <section className="border-b border-sand-border bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-wider uppercase text-sage">
              {locale === "ar" ? "المشاركة المجتمعية" : "Community Action"}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-forest">
              {locale === "ar"
                ? "كيف يمكنك المساهمة غير التبرع المالي"
                : "Ways to Participate & Stand Together"}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ways.map((way) => {
              const Icon = way.icon;
              return (
                <div
                  key={way.title.en}
                  className="flex flex-col justify-between rounded-xl border border-sand-border bg-white p-6"
                >
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-sage-wash text-forest">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-xl font-bold text-forest">
                      {pickText(way.title, locale)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                      {pickText(way.text, locale)}
                    </p>
                  </div>

                  <div className="mt-6 pt-2">
                    {way.external ? (
                      <a
                        href={way.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-bold text-forest hover:underline underline-offset-4"
                      >
                        <span>{pickText(way.cta, locale)}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={way.href}
                        className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-bold text-forest hover:underline underline-offset-4"
                      >
                        <span>{pickText(way.cta, locale)}</span>
                        <ArrowRight
                          className="h-4 w-4 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center gap-3 rounded-xl border border-sand-border bg-white p-5 text-sm text-charcoal/90">
            <Share2 className="h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
            <p>
              {locale === "ar" ? (
                <>
                  شارك حملاتنا الموثقة مع مجتمعك أو تابع{" "}
                  <a
                    href={SITE_META.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-forest underline underline-offset-4"
                  >
                    {SITE_META.social.instagramHandle}
                  </a>{" "}
                  لنشر التوعية والدعم.
                </>
              ) : (
                <>
                  Share our verified campaigns with your community or follow{" "}
                  <a
                    href={SITE_META.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-forest underline underline-offset-4"
                  >
                    {SITE_META.social.instagramHandle}
                  </a>{" "}
                  to help amplify direct relief efforts.
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Donor Privacy & Tax-Deductibility Assurance */}
      <section className="bg-ivory py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-4 rounded-xl border border-forest/20 bg-sage-wash p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-forest" aria-hidden="true" />
              <div className="text-sm text-charcoal">
                <p className="font-bold text-forest">
                  {locale === "ar"
                    ? "الإعفاء الضريبي وخصوصية المتبرعين"
                    : "Tax-Deductibility & Donor Privacy"}
                </p>
                <p className="mt-1 leading-relaxed text-charcoal/85">
                  {locale === "ar"
                    ? "لا تبيع مؤسسة أمل بيانات المتبرعين ولا تؤجرها، وتحترم التبرعات مجهولة الهوية، ولا تنشر أسماء المتبرعين أو مبالغ تبرعاتهم دون إذن."
                    : "ARRF does not sell or rent donor personal information, honors anonymous donations, and never publishes donor names or amounts without permission."}
                </p>
              </div>
            </div>
            <Link
              href={`${basePrefix}/privacy-policy`}
              className="shrink-0 text-sm font-bold text-forest underline underline-offset-4"
            >
              {locale === "ar" ? "اقرأ سياسة الخصوصية" : "Read Privacy Policy"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
