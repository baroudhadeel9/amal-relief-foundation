"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  HandHeart,
  Scale,
  Shield,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Utensils,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { HeroCurveDivider } from "@/components/BotanicalAccents";
import { ABOUT_CONTENT, HOME_CONTENT, SITE_META, pickText } from "@/data/content";
import type { Locale } from "@/data/types";

const SILK_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AboutShowcase({ locale }: { locale: Locale }) {
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const principleIcons = [Shield, Scale, Compass, Users];
  const ramadanIcons = [Utensils, HandHeart, Sparkles];

  function openModal() {
    const d = dialogRef.current;
    if (d && !d.open) {
      d.showModal();
      setModalOpen(true);
    }
  }

  function closeModal() {
    const d = dialogRef.current;
    if (d && d.open) {
      d.close();
      setModalOpen(false);
    }
  }

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => setModalOpen(false);
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const gridCards = [
    {
      icon: HandHeart,
      title: { en: "Our Mission & Overview", ar: "نظرة عامة ورسالتنا" },
      text: {
        en: "Direct humanitarian relief for families in Gaza grounded in ethical practice, dignity, and transparency.",
        ar: "تقديم الدعم الإنساني المباشر للأسر في غزة بكرامة وشفافية والتزام طويل الأمد.",
      },
    },
    {
      icon: ShieldCheck,
      title: { en: "Roots & Board Oversight", ar: "الجذور والحوكمة" },
      text: {
        en: "Founded to formalize grassroots efforts into a Virginia nonprofit governed by a Board of Directors.",
        ar: "تأسست لإضفاء هيكلية مسؤولة على المبادرات الشعبية بإشراف مجلس إدارة ورقابة مالية منضبطة.",
      },
    },
    {
      icon: Target,
      title: { en: "Ramadan Relief Priority", ar: "المبادرة الرمضانية" },
      text: {
        en: "Food assistance, direct Zakat financial flexibility, and Eid clothing restoring dignity for children.",
        ar: "مساعدات غذائية وإفطار، وتوزيع زكاة مباشر، وكسوة عيد للأطفال تصون الكرامة.",
      },
    },
    {
      icon: Scale,
      title: { en: "Operating Principles", ar: "مبادئنا الأساسية" },
      text: {
        en: "Dignity-first aid, transparency, lean administrative operations, and community-rooted trust.",
        ar: "الإغاثة القائمة على الكرامة، الشفافية، عمليات رشيقة، وثقة متجذرة في المجتمع.",
      },
    },
  ];

  return (
    <section
      id="about"
      tabIndex={-1}
      className="relative overflow-x-clip bg-ivory"
    >
      <div className="mx-auto max-w-[1340px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-12 rtl:lg:flex-row-reverse">
          {/* Narrative & 2x2 Summary Cards Column (Positioned LEFT on Desktop RTL & LTR matching reference) */}
          <motion.div
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: SILK_EASE }}
            className="w-full min-w-0 lg:w-[58%]"
          >
            {/* Eyebrow Pill */}
            <p className="inline-flex items-center gap-1.5 rounded-full border border-sand-border bg-white px-3.5 py-1 text-xs font-bold text-forest shadow-2xs">
              <CheckCircle2 className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              <span>
                {locale === "ar"
                  ? "عن المؤسسة · من نحن"
                  : "About Foundation · Who We Are"}
              </span>
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">
              {pickText(SITE_META.brandName, locale)}
            </h2>

            <p className="mt-1.5 text-base font-bold text-sage sm:text-lg">
              {locale === "ar"
                ? "معاً من أجل عالم أكثر إنسانية"
                : "Fighting for a better world"}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-[1.85] text-charcoal/88 sm:text-base">
              {locale === "ar"
                ? ABOUT_CONTENT.overviewParagraphs.ar[0]
                : ABOUT_CONTENT.overviewParagraphs.en[0]}
            </p>

            {/* 2x2 Unboxed Editorial Pillars (Hairline Top Rule + Clean Typography) */}
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {gridCards.map((card, idx) => {
                const Icon = card.icon;
                const indexLabel = String(idx + 1).padStart(2, "0");
                return (
                  <motion.div
                    key={card.title.en}
                    initial={
                      reduced
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 18 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: SILK_EASE,
                    }}
                    className="border-t border-sand-border pt-4 text-start"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage-wash text-forest">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span
                        dir="ltr"
                        className="text-xs font-extrabold tracking-widest text-sage/65 tabular-nums"
                      >
                        {indexLabel}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-extrabold text-forest">
                      {pickText(card.title, locale)}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal/80 sm:text-[13px]">
                      {pickText(card.text, locale)}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Dark Forest Green Pill Button opening Complete About Story & Governance Brief */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={openModal}
                aria-expanded={modalOpen}
                className="btn-sheen group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-forest px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep active:scale-[0.98]"
              >
                <span>
                  {locale === "ar"
                    ? "تعرف على المزيد عن مسيرتنا"
                    : "Learn more about our journey"}
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.div>

          {/* Tall Rounded Flag Photo Column with Floating Glass Badge (Positioned RIGHT on Desktop RTL & LTR) */}
          <motion.div
            initial={
              reduced
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 28, scale: 0.98 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, delay: 0.08, ease: SILK_EASE }}
            className="w-full lg:w-[42%]"
          >
            <div className="relative overflow-hidden rounded-3xl border border-sand-border bg-white p-1.5 shadow-[0_24px_60px_-20px_rgba(22,75,53,0.18)]">
              <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-[1.25rem] bg-cream">
                <Image
                  src="/images/gaza-flag-about.jpg"
                  alt={
                    locale === "ar"
                      ? "رفع العلم الفلسطيني وسط غزة تعبيراً عن الصمود والأمل"
                      : "Palestinian flag raised above Gaza skyline representing resilience and solidarity"
                  }
                  width={1200}
                  height={850}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />

                {/* Sleek Floating Verification Pill Inside Photo Corner */}
                <div className="absolute start-3.5 bottom-3.5 inline-flex max-w-[calc(100%-1.75rem)] items-center gap-3 rounded-2xl border border-white/85 bg-ivory/94 px-3.5 py-2.5 shadow-lg backdrop-blur-md">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 text-start">
                    <p className="truncate text-xs font-extrabold text-forest sm:text-sm">
                      {locale === "ar"
                        ? "عمل إغاثي مباشر في غزة"
                        : "Direct Relief Work in Gaza"}
                    </p>
                    <p className="truncate text-[11px] font-medium text-muted">
                      {locale === "ar"
                        ? "بقيادة مجتمعية · كرامة وشفافية"
                        : "Community-led · Dignity & transparency"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smooth Transition Curve into Initiatives Cream Band */}
      <HeroCurveDivider fillClass="fill-cream" />

      {/* Complete In-Page Organizational Brief Modal (All exact pasted sections preserved verbatim) */}
      <dialog
        ref={dialogRef}
        aria-label={pickText(SITE_META.brandName, locale)}
        className="lightbox-dialog overflow-hidden shadow-2xl"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
      >
        <div className="flex max-h-[88dvh] flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-sand-border bg-cream px-5 py-4 sm:px-6">
            <div>
              <p className="text-xs font-bold tracking-wider uppercase text-sage">
                {pickText(ABOUT_CONTENT.executiveBriefTitle, locale)}
              </p>
              <h3 className="mt-0.5 text-lg font-extrabold text-forest sm:text-xl">
                {pickText(ABOUT_CONTENT.subtitle, locale)}
              </h3>
            </div>
            <button
              type="button"
              onClick={closeModal}
              autoFocus
              aria-label={locale === "ar" ? "إغلاق التفاصيل" : "Close details"}
              className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-md border border-sand-border bg-white text-forest hover:bg-ivory"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-8 overflow-y-auto bg-ivory p-5 sm:p-8">
            {/* Executive Brief */}
            <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-sand-border bg-white p-5 sm:grid-cols-2">
              {ABOUT_CONTENT.executiveBriefItems.map((item) => (
                <div key={item.label.en} className="border-s-2 border-forest/30 ps-3">
                  <dt className="text-xs font-bold text-sage">
                    {pickText(item.label, locale)}
                  </dt>
                  <dd dir="auto" className="mt-0.5 text-sm font-bold text-forest">
                    {pickText(item.value, locale)}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Overview */}
            <div className="space-y-3">
              <h4 className="text-lg font-extrabold text-forest">
                {pickText(ABOUT_CONTENT.overviewTitle, locale)}
              </h4>
              {(locale === "ar"
                ? ABOUT_CONTENT.overviewParagraphs.ar
                : ABOUT_CONTENT.overviewParagraphs.en
              ).map((p, idx) => (
                <p key={idx} className="text-sm leading-[1.85] text-charcoal/90 sm:text-base">
                  {p}
                </p>
              ))}
            </div>

            {/* Background & Rationale */}
            <div className="space-y-3 border-t border-sand-border pt-6">
              <h4 className="text-lg font-extrabold text-forest">
                {pickText(ABOUT_CONTENT.backgroundTitle, locale)}
              </h4>
              {(locale === "ar"
                ? ABOUT_CONTENT.backgroundParagraphs.ar
                : ABOUT_CONTENT.backgroundParagraphs.en
              ).map((p, idx) => (
                <p key={idx} className="text-sm leading-[1.85] text-charcoal/90 sm:text-base">
                  {p}
                </p>
              ))}
            </div>

            {/* Ramadan Humanitarian Initiative */}
            <div className="space-y-4 border-t border-sand-border pt-6">
              <h4 className="text-lg font-extrabold text-forest">
                {pickText(HOME_CONTENT.ramadanActivities.title, locale)}
              </h4>
              <p className="text-sm leading-relaxed text-charcoal/85 sm:text-base">
                {pickText(HOME_CONTENT.ramadanActivities.description, locale)}
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {HOME_CONTENT.ramadanActivities.pillars.map((pillar, i) => {
                  const Icon = ramadanIcons[i] ?? HandHeart;
                  return (
                    <div
                      key={pillar.title.en}
                      className="rounded-xl border border-sand-border bg-white p-4"
                    >
                      <Icon className="h-5 w-5 text-forest" aria-hidden="true" />
                      <p className="mt-2 text-sm font-bold text-forest">
                        {pickText(pillar.title, locale)}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {pickText(pillar.description, locale)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Operating Principles */}
            <div className="space-y-4 border-t border-sand-border pt-6">
              <h4 className="text-lg font-extrabold text-forest">
                {pickText(ABOUT_CONTENT.principlesTitle, locale)}
              </h4>
              <p className="text-sm text-charcoal/85">
                {pickText(ABOUT_CONTENT.principlesIntro, locale)}
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ABOUT_CONTENT.principles.map((pr, idx) => {
                  const Icon = principleIcons[idx] ?? Shield;
                  return (
                    <div
                      key={pr.title.en}
                      className="flex items-start gap-3 rounded-xl border border-sand-border bg-white p-4"
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-bold text-forest">
                          {pickText(pr.title, locale)}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {pickText(pr.description, locale)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Governance & Oversight */}
            <div className="space-y-2 border-t border-sand-border pt-6">
              <h4 className="text-lg font-extrabold text-forest">
                {pickText(ABOUT_CONTENT.governanceTitle, locale)}
              </h4>
              <p className="text-sm leading-[1.85] text-charcoal/90 sm:text-base">
                {pickText(ABOUT_CONTENT.governanceText, locale)}
              </p>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
