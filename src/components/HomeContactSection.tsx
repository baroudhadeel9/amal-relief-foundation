"use client";

import {
  ArrowRight,
  CalendarHeart,
  Clock,
  Handshake,
  HeartHandshake,
  Users,
} from "lucide-react";
import { useState } from "react";
import { ContactForm } from "@/components/ContactForm";
import { EditorialReveal } from "@/components/MotionPrimitives";
import type { Locale } from "@/data/types";

export function HomeContactSection({ locale }: { locale: Locale }) {
  const [topic, setTopic] = useState<string>("general");
  const [focusNonce, setFocusNonce] = useState<number>(0);

  const pathways = [
    {
      value: "donate",
      icon: HeartHandshake,
      title: {
        en: "Donation Questions",
        ar: "استفسار عن التبرع",
      },
      desc: {
        en: "Ask about project allocation, tax receipts, or sponsorship.",
        ar: "اسأل عن تخصيص التبرعات أو الإيصالات الضريبية أو الكفالة.",
      },
    },
    {
      value: "volunteer",
      icon: Users,
      title: {
        en: "Volunteer With Us",
        ar: "التطوع معنا",
      },
      desc: {
        en: "Offer your time, skills, or local community outreach support.",
        ar: "ساهم بوقتك أو مهاراتك أو دعمك في التنظيم والتواصل المجتمعي.",
      },
    },
    {
      value: "fundraiser",
      icon: CalendarHeart,
      title: {
        en: "Host a Fundraiser",
        ar: "استضافة فعالية خيرية",
      },
      desc: {
        en: "Organize a gathering, screening, or bazaar for Gaza relief.",
        ar: "نظّم لقاءً أو بازاراً أو أمسية مجتمعية لدعم الأسر في غزة.",
      },
    },
    {
      value: "partner",
      icon: Handshake,
      title: {
        en: "Community Partnership",
        ar: "شراكة مجتمعية",
      },
      desc: {
        en: "Collaborate with Amal on transparent humanitarian relief.",
        ar: "تعاون معنا في مبادرات إنسانية موثوقة وشفافة.",
      },
    },
  ];

  function selectPathway(value: string) {
    setTopic(value);
    setFocusNonce((n) => n + 1);
  }

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
      <EditorialReveal className="space-y-6 lg:col-span-5">
        <div>
          <p className="inline-flex items-center gap-1.5 rounded-full border border-sand-border bg-white px-3.5 py-1 text-xs font-bold text-sage shadow-2xs">
            <Clock className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
            <span>
              {locale === "ar"
                ? "تواصل مباشر · نرد خلال 48 ساعة"
                : "Direct Contact · Reply within 48 hours"}
            </span>
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">
            {locale === "ar"
              ? "تواصل مع فريق مؤسسة أمل"
              : "Reach Amal Relief and Renewal Foundation"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/85 sm:text-base">
            {locale === "ar"
              ? "اختر موضوع رسالتك أدناه ليتم تجهيز النموذج مباشرة، أو اكتب لنا استفسارك وسيتواصل معك فريقنا."
              : "Select a topic below to pre-select it in the form, or write directly to our leadership and team."}
          </p>
        </div>

        <div className="space-y-2.5">
          {pathways.map((item) => {
            const Icon = item.icon;
            const active = topic === item.value;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => selectPathway(item.value)}
                className={`group flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-start transition-all duration-200 ${
                  active
                    ? "border-forest bg-sage-wash/55 shadow-xs"
                    : "border-sand-border bg-white/85 hover:border-forest/40 hover:bg-white"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      active
                        ? "bg-forest text-white"
                        : "bg-sage-wash text-forest group-hover:bg-forest group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-forest">
                      {locale === "ar" ? item.title.ar : item.title.en}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      {locale === "ar" ? item.desc.ar : item.desc.en}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className={`h-4 w-4 shrink-0 transition-transform rtl:rotate-180 ${
                    active
                      ? "text-forest translate-x-0.5 rtl:-translate-x-0.5"
                      : "text-sage/60 group-hover:text-forest group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </EditorialReveal>

      <EditorialReveal delay={0.08} className="lg:col-span-7">
        <ContactForm
          locale={locale}
          selectedTopic={topic}
          onTopicChange={setTopic}
          focusNonce={focusNonce}
        />
      </EditorialReveal>
    </div>
  );
}
