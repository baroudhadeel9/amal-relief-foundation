import Image from "next/image";
import {
  BookOpen,
  ChevronRight,
  HandHeart,
  HeartHandshake,
  Home,
  Sprout,
} from "lucide-react";
import {
  HeroCurveDivider,
  OliveSprigAccent,
} from "@/components/BotanicalAccents";
import { HeroItem, HeroStagger } from "@/components/MotionPrimitives";
import { SITE_META } from "@/data/content";
import type { Locale } from "@/data/types";
import { getMessages } from "@/lib/messages";

export function HeroSection({ locale }: { locale: Locale }) {
  const t = getMessages(locale).hero;
  const pillarIcons = [Home, BookOpen, HandHeart];

  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative overflow-x-clip bg-cream"
    >
      {/* Full-Bleed Vibrant Background Photography on Outer Side (Desktop lg+) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 end-0 hidden w-[58%] overflow-hidden lg:block"
      >
        <div className="hero-photo-settle h-full w-full">
          <Image
            src="/images/hero-child-hope.jpg"
            alt=""
            width={960}
            height={1280}
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 1vw, 58vw"
            className="scroll-parallax-cover h-full w-full object-cover object-[50%_20%] brightness-[0.99] contrast-[1.03]"
          />
        </div>
        {/* Clean feathered transition strictly along inner edge into Warm Cream */}
        <div
          className={`absolute inset-0 ${
            locale === "ar"
              ? "bg-gradient-to-l from-cream from-0% via-cream/75 via-22% to-transparent to-56%"
              : "bg-gradient-to-r from-cream from-0% via-cream/75 via-22% to-transparent to-56%"
          }`}
        />
        {/* Gentle top & bottom cream melts so fixed header logo/actions and bottom curve sit on one unified canvas */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-cream/75 via-cream/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-cream/75 to-transparent" />
      </div>

      {/* Distinct Botanical Olive Leaf Sprig framing outer edge */}
      <OliveSprigAccent
        flip={locale === "en"}
        className="scroll-parallax-soft pointer-events-none absolute top-24 end-1 z-10 h-52 w-36 text-forest/15 lg:h-64 lg:w-44 lg:text-forest/55"
      />

      {/* Hero Foreground Container (padded cleanly below transparent unified Header) */}
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-20 lg:px-8 lg:pt-32 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <HeroStagger className="min-w-0 space-y-5 lg:col-span-6">
            <HeroItem>
              <span className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-ivory/95 px-4 py-1.5 text-xs font-bold text-forest shadow-2xs sm:text-sm">
                <Sprout className="h-4 w-4 text-sage" aria-hidden="true" />
                <span>{t.kicker}</span>
              </span>
            </HeroItem>

            <HeroItem>
              <h1 className="max-w-xl text-4xl font-extrabold tracking-tight text-forest sm:text-5xl xl:text-[3.35rem] xl:leading-[1.15]">
                {t.headline}
              </h1>
            </HeroItem>

            <HeroItem>
              <p className="max-w-lg text-base leading-[1.85] text-charcoal/90 sm:text-lg">
                {t.description}
              </p>
            </HeroItem>

            <HeroItem>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href={SITE_META.donationLinks.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen inline-flex min-h-[50px] items-center gap-2 rounded-full bg-forest px-7 py-3 text-base font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep active:scale-[0.98]"
                >
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  <span>{t.primaryCta}</span>
                </a>

                <a
                  href="#our-work"
                  className="group inline-flex min-h-[50px] items-center gap-1.5 rounded-full border border-forest/30 bg-ivory/90 px-6 py-3 text-base font-bold text-forest transition-all duration-300 hover:-translate-y-0.5 hover:border-forest hover:bg-white"
                >
                  <span>{t.secondaryCta}</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </HeroItem>

            {/* Unboxed Minimalist 3-Pillar Strip sitting directly on Cream surface */}
            <HeroItem>
              <div className="mt-4 grid grid-cols-3 divide-x divide-forest/20 pt-6 rtl:divide-x-reverse">
                {t.pillars.map((pillar, idx) => {
                  const Icon = pillarIcons[idx] ?? HandHeart;
                  return (
                    <div
                      key={pillar.title}
                      className="flex flex-col items-center px-2 text-center transition-transform duration-300 hover:-translate-y-1 sm:px-4"
                    >
                      <Icon className="h-6 w-6 text-forest" aria-hidden="true" />
                      <p className="mt-2 text-xs font-extrabold leading-snug text-forest sm:text-sm">
                        {pillar.title}
                      </p>
                    </div>
                  );
                })}
              </div>
            </HeroItem>
          </HeroStagger>

          {/* Clean Mobile Photograph Frame (< lg screens) */}
          <div className="overflow-hidden rounded-3xl shadow-md lg:hidden">
            <div className="relative aspect-[4/4.1] w-full bg-forest/10">
              <Image
                src="/images/hero-child-hope.jpg"
                alt={t.mainPhotoAlt}
                width={960}
                height={1280}
                priority
                sizes="100vw"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Seamless Curved Cut across Bottom of Hero */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
        <HeroCurveDivider fillClass="fill-ivory" />
      </div>
    </section>
  );
}
