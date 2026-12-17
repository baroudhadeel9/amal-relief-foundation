import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  HandHeart,
  Heart,
  ShieldCheck,
  Users,
} from "lucide-react";
import { AboutShowcase } from "@/components/AboutShowcase";
import {
  HeroCurveDivider,
  OliveSprigAccent,
} from "@/components/BotanicalAccents";
import { FieldGalleryLightbox } from "@/components/FieldGalleryLightbox";
import { HeroSection } from "@/components/HeroSection";
import { HomeContactSection } from "@/components/HomeContactSection";
import { InitiativeShowcase } from "@/components/InitiativeShowcase";
import {
  AnimatedStat,
  EditorialReveal,
  StaggerCard,
} from "@/components/MotionPrimitives";
import { UpdatesExplorer } from "@/components/UpdatesExplorer";
import {
  GALLERY_PHOTOS,
  HOME_CONTENT,
  PROJECTS,
  SITE_META,
  UPDATES_AND_EVENTS,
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
    path: "",
    title: pickText(HOME_CONTENT.hero.headline, locale),
    description: pickText(HOME_CONTENT.hero.subheadline, locale),
  });
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "ar" ? "ar" : "en";
  const basePrefix = `/${locale}`;

  const impactIcons = [Heart, Users, BookOpen, ShieldCheck];

  const givingChannels = [
    {
      title: { en: "General Relief Fund", ar: "صندوق الإغاثة العام" },
      tag: { en: "Where Most Needed", ar: "حيث الحاجة أشد" },
      description: {
        en: "Supports urgent humanitarian food aid, seasonal relief, and flexible rapid assistance across Gaza.",
        ar: "يدعم الإغاثة الغذائية العاجلة والبرامج الموسمية والمساعدات السريعة حيث تشتد الحاجة في غزة.",
      },
      cta: { en: "Donate General Aid", ar: "تبرع للإغاثة العامة" },
      href: SITE_META.donationLinks.general,
    },
    ...PROJECTS.map((proj) => ({
      title: proj.name,
      tag: proj.shortTag,
      description: proj.summary,
      cta: proj.ctaLabel,
      href: proj.donateUrl,
    })),
  ];

  return (
    <>
      {/* 1. HERO SECTION (#home) */}
      <HeroSection locale={locale} />

      {/* 2. ABOUT, STORY, OFFICIAL EMBLEM & GOVERNANCE (#about) */}
      <AboutShowcase locale={locale} />

      {/* 3. FEATURED INITIATIVES (#our-work — Centered Soft Cream Band matching Reference) */}
      <section
        id="our-work"
        tabIndex={-1}
        className="relative overflow-x-clip bg-cream pt-12 pb-16 sm:pt-16 sm:pb-20"
      >
        <OliveSprigAccent
          flip={locale === "ar"}
          className="scroll-parallax-soft pointer-events-none absolute top-8 start-0 h-44 w-32 text-forest/12"
        />

        <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <EditorialReveal className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center rounded-full border border-sand-border bg-white/90 px-4 py-1 text-xs font-bold text-sage shadow-2xs">
              {locale === "ar"
                ? "مشاريعنا المستمرة · مبادراتنا في غزة"
                : "Ongoing Initiatives · Programs in Gaza"}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">
              {locale === "ar"
                ? "مشاريع تلامس حياة أهلنا مباشرة"
                : "Initiatives Reaching Families Directly"}
            </h2>
          </EditorialReveal>

          <InitiativeShowcase projects={PROJECTS} locale={locale} />
        </div>
      </section>

      {/* 4. LIGHT EDITORIAL ACCOUNTABILITY STRIP + COMPACT GALLERY STRIP (#impact) */}
      <section id="impact" tabIndex={-1} className="relative">
        <div className="border-y border-sand-border/80 bg-ivory py-14 sm:py-16">
          <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
            <EditorialReveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold tracking-wider uppercase text-sage">
                {pickText(HOME_CONTENT.verifiedFacts.eyebrow, locale)}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-forest sm:text-3xl">
                {locale === "ar"
                  ? "معاً نحقق أثراً حقيقياً على الأرض"
                  : "Making Verified Impact on the Ground"}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                {pickText(HOME_CONTENT.verifiedFacts.subtitle, locale)}
              </p>
            </EditorialReveal>

            <div className="mt-10 grid grid-cols-1 divide-y divide-sand-border/80 sm:grid-cols-2 sm:gap-8 sm:divide-y-0 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-sand-border/80 rtl:lg:divide-x-reverse">
              {HOME_CONTENT.verifiedFacts.items.map((item, idx) => {
                const Icon = impactIcons[idx] ?? HandHeart;
                return (
                  <StaggerCard
                    key={item.label.en}
                    delay={idx * 0.08}
                    className="flex flex-col items-center px-5 py-6 text-center sm:py-2 lg:px-6"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sage-wash text-forest transition-transform duration-300 hover:scale-110">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p
                      dir="ltr"
                      className="mt-3.5 text-3xl font-extrabold tracking-tight text-forest tabular-nums sm:text-4xl"
                    >
                      <AnimatedStat value={pickText(item.value, locale)} />
                    </p>
                    <h3 className="mt-1.5 text-sm font-bold text-charcoal">
                      {pickText(item.label, locale)}
                    </h3>
                    <p className="mt-1.5 max-w-[26ch] text-xs leading-relaxed text-muted">
                      {pickText(item.note, locale)}
                    </p>
                  </StaggerCard>
                );
              })}
            </div>

            <div className="mt-9 text-center">
              <Link
                href={`${basePrefix}/legal-transparency`}
                className="group inline-flex items-center gap-1.5 text-xs font-bold text-sage transition-colors hover:text-forest sm:text-sm"
              >
                <span>
                  {locale === "ar"
                    ? "اطّلع على التزامات الشفافية والحوكمة"
                    : "Review Governance & Transparency Disclosures"}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Field Documentation Horizontal 4-Card Strip */}
        <div className="bg-cream py-14 sm:py-16">
          <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
            <EditorialReveal className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center rounded-full border border-sand-border bg-white px-4 py-1 text-xs font-bold text-sage shadow-2xs">
                {locale === "ar"
                  ? "من الميدان في غزة — توثيق حقيقي"
                  : "From the Ground in Gaza — Field Documentation"}
              </p>
              <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-forest sm:text-3xl">
                {locale === "ar"
                  ? "توثيق مباشر لجهودنا الإغاثية في الميدان"
                  : "Direct Documentation from Our Field Teams"}
              </h3>
            </EditorialReveal>

            <div className="mt-8">
              <FieldGalleryLightbox photos={GALLERY_PHOTOS} locale={locale} />
            </div>
          </div>
        </div>

        <HeroCurveDivider fillClass="fill-ivory" />
      </section>

      {/* 5. PUBLISHED NEWS & UPDATES (#updates — Centered Heading + Horizontal Split Cards) */}
      <section id="updates" tabIndex={-1} className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <EditorialReveal className="mx-auto mb-8 max-w-2xl text-center">
            <p className="inline-flex items-center rounded-full border border-sand-border bg-white px-4 py-1 text-xs font-bold text-sage shadow-2xs">
              {locale === "ar" ? "آخر التطورات" : "Latest Updates"}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">
              {locale === "ar"
                ? "أخبار وتحديثات إغاثية موثقة"
                : "Published Updates & Dispatches"}
            </h2>
          </EditorialReveal>

          <UpdatesExplorer items={UPDATES_AND_EVENTS} locale={locale} />
        </div>
      </section>

      {/* 6. INVITING DARK FOREST FEATHERED PHOTO BANNER + DIRECT ZEFFY CHANNELS (#get-involved) */}
      <section id="get-involved" tabIndex={-1} className="bg-ivory pt-2 pb-16 sm:pb-20">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          {/* Rounded Forest Banner with Feathered Child Hope Visual echoing Reference */}
          <EditorialReveal>
            <div className="dark-surface relative overflow-hidden rounded-3xl bg-gradient-to-br from-forest via-forest to-forest-deep text-white ring-1 ring-white/10 shadow-[0_24px_60px_-20px_rgba(22,75,53,0.45)] md:flex md:min-h-[300px] md:items-center">
              {/* Mobile Top Portrait with Bottom Fade */}
              <div className="relative h-64 w-full overflow-hidden md:hidden">
                <Image
                  src="/images/mission-boy-smile.jpg"
                  alt=""
                  width={768}
                  height={1024}
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_24%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/35 to-transparent" />
              </div>

              {/* Desktop Feathered Portrait Blending seamlessly into Forest Green from Inner Edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 end-0 hidden w-[42%] max-w-[400px] overflow-hidden md:block"
              >
                <Image
                  src="/images/mission-boy-smile.jpg"
                  alt=""
                  width={768}
                  height={1024}
                  loading="lazy"
                  className="scroll-parallax-cover h-full w-full object-cover object-[50%_26%]"
                />
                <div
                  className={`absolute inset-0 ${
                    locale === "ar"
                      ? "bg-gradient-to-l from-forest from-0% via-forest/65 via-18% to-transparent to-48%"
                      : "bg-gradient-to-r from-forest from-0% via-forest/65 via-18% to-transparent to-48%"
                  }`}
                />
              </div>

              <OliveSprigAccent
                flip={locale === "ar"}
                className="scroll-parallax-soft pointer-events-none absolute top-1/2 hidden h-56 w-40 -translate-y-1/2 text-white/10 md:block md:end-[34%]"
              />

              <div className="relative z-10 px-6 pt-2 pb-10 sm:px-12 md:max-w-[60%] md:py-12">
                <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                  {locale === "ar"
                    ? "كن جزءاً من رسالتنا — تبرع الآن"
                    : "Be Part of Our Mission — Donate Now"}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/90 sm:text-base">
                  {locale === "ar"
                    ? "بمساهمتك، نصل إلى العائلات الأكثر حاجة ونعيد الأمل لقلوب الأطفال في غزة."
                    : "Your generosity delivers urgent food, water, shelter, and education to families in Gaza."}
                </p>

                <div className="mt-7">
                  <a
                    href={SITE_META.donationLinks.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-white px-7 py-3 text-sm font-extrabold text-forest shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream active:scale-[0.98] sm:text-base"
                  >
                    <span>
                      {locale === "ar"
                        ? "تبرع الآن وساند أهلنا"
                        : "Donate Now & Support Families"}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </EditorialReveal>

          {/* Compact Quick-Giving Ribbon (Replacing Duplicate Cards) */}
          <EditorialReveal>
            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-sand-border bg-white px-5 py-4 shadow-2xs lg:flex-row lg:items-center lg:justify-between">
              <p className="text-xs font-extrabold tracking-wide text-forest sm:text-sm">
                {locale === "ar"
                  ? "أو اختر قناة تبرع مباشرة عبر Zeffy:"
                  : "Or give directly through our verified Zeffy campaigns:"}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                {givingChannels.map((channel) => (
                  <a
                    key={channel.title.en}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-sand-border bg-ivory px-3.5 py-1.5 text-xs font-bold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white"
                  >
                    <span>{pickText(channel.title, locale)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 7. INTERACTIVE CONTACT PATHWAYS & FORM (#contact) */}
      <section id="contact" tabIndex={-1} className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HomeContactSection locale={locale} />
        </div>
      </section>
    </>
  );
}
