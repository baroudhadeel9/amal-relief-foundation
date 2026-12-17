import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, HeartHandshake, Mail, MapPin } from "lucide-react";
import { OliveSprigAccent } from "@/components/BotanicalAccents";
import { InstagramIcon } from "@/components/BrandIcons";
import { PROJECTS, SITE_META, pickText } from "@/data/content";
import { NAV_LINKS, UI_STRINGS } from "@/data/i18n";
import type { Locale } from "@/data/types";

export function SiteFooter({ locale }: { locale: Locale }) {
  const basePrefix = `/${locale}`;

  return (
    <footer className="dark-surface relative overflow-hidden border-t border-forest-deep bg-gradient-to-b from-forest via-forest to-forest-deep text-cream">
      <OliveSprigAccent
        flip={locale === "en"}
        className="pointer-events-none absolute -bottom-6 end-0 h-56 w-40 text-white/[0.06]"
      />

      <div className="relative mx-auto max-w-[1340px] px-4 pt-14 pb-8 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Identity & Direct Action Column */}
          <div className="space-y-5 lg:col-span-4">
            <Link
              href={basePrefix}
              className="group inline-flex items-center gap-4 transition-opacity duration-200 hover:opacity-95"
            >
              <Image
                src="/brand/amal-logo-transparent.png"
                alt={pickText(SITE_META.brandName, locale)}
                width={160}
                height={160}
                className="h-24 w-24 shrink-0 object-contain brightness-0 invert opacity-95 transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="text-start">
                <p className="text-base font-extrabold leading-snug text-white">
                  {pickText(SITE_META.brandName, locale)}
                </p>
                <p
                  dir="ltr"
                  className="mt-1.5 inline-flex items-center rounded-full border border-cream/25 bg-white/8 px-2.5 py-0.5 text-[11px] font-bold text-cream/90"
                >
                  501(c)(3) · EIN {SITE_META.ein}
                </p>
              </div>
            </Link>

            <p className="max-w-sm text-xs leading-relaxed text-cream/85 sm:text-sm">
              {pickText(UI_STRINGS.footer.einDisclosure, locale)}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={SITE_META.donationLinks.general}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-extrabold text-forest shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream active:scale-[0.98] sm:text-sm"
              >
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                <span>{pickText(UI_STRINGS.donateButton, locale)}</span>
              </a>

              <a
                href={SITE_META.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-cream/25 bg-white/8 px-4 py-2 text-xs font-semibold text-cream transition-colors hover:border-cream/55 hover:bg-white/15"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                <span dir="ltr">{SITE_META.social.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Foundation Navigation Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold tracking-wider uppercase text-cream/65">
              {pickText(UI_STRINGS.footer.exploreHeading, locale)}
            </h2>
            <nav
              aria-label={pickText(UI_STRINGS.footerNavLabel, locale)}
              className="mt-4"
            >
              <ul className="space-y-2 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={`${basePrefix}#${item.sectionId}`}
                      className="inline-flex py-1 text-cream/85 transition-all duration-200 hover:translate-x-0.5 hover:text-white rtl:hover:-translate-x-0.5"
                    >
                      {pickText(item.label, locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Initiatives & Programs */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-wider uppercase text-cream/65">
              {pickText(UI_STRINGS.footer.initiativesHeading, locale)}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {PROJECTS.map((proj) => (
                <li key={proj.slug}>
                  <Link
                    href={`${basePrefix}/projects/${proj.slug}`}
                    className="inline-flex py-1 text-cream/85 transition-all duration-200 hover:translate-x-0.5 hover:text-white rtl:hover:-translate-x-0.5"
                  >
                    {pickText(proj.name, locale)}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SITE_META.donationLinks.bazaarFundraiser}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 text-cream/85 transition-colors hover:text-white"
                >
                  <span>
                    {locale === "ar"
                      ? "بازار دعم الأسر في غزة"
                      : "Support Families Bazaar"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_META.donationLinks.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 font-bold text-white transition-colors hover:underline underline-offset-4"
                >
                  <span>
                    {locale === "ar"
                      ? "بوابة التبرع العامة (Zeffy)"
                      : "General Zeffy Portal"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Governance & Direct Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-wider uppercase text-cream/65">
              {pickText(UI_STRINGS.footer.governanceHeading, locale)}
            </h2>

            <div className="mt-4 space-y-3.5 rounded-2xl border border-white/12 bg-white/[0.05] p-4 text-xs sm:text-[13px]">
              <div className="flex items-start gap-2.5 text-cream/90">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-cream/75"
                  aria-hidden="true"
                />
                <span>{pickText(SITE_META.location, locale)}</span>
              </div>

              <div className="border-t border-white/10 pt-3">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-cream/65">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {locale === "ar" ? "البريد المباشر" : "Founder & Programs"}
                  </span>
                </p>
                <a
                  href={`mailto:${SITE_META.emails.primary}`}
                  className="mt-1 block break-words text-start text-xs font-medium text-white/95 hover:underline underline-offset-4"
                >
                  <span dir="ltr" className="inline-block max-w-full break-all">
                    {SITE_META.emails.primary}
                  </span>
                </a>
              </div>

              <div className="border-t border-white/10 pt-3">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-cream/65">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {locale === "ar" ? "الاستفسارات العامة" : "General Inquiries"}
                  </span>
                </p>
                <a
                  href={`mailto:${SITE_META.emails.general}`}
                  className="mt-1 block break-words text-start text-xs font-medium text-white/95 hover:underline underline-offset-4"
                >
                  <span dir="ltr" className="inline-block max-w-full break-all">
                    {SITE_META.emails.general}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Bottom Legal & Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-cream/75 lg:flex-row lg:items-center">
          <p>{pickText(UI_STRINGS.footer.copyright, locale)}</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold text-cream/85">
            <Link
              href={`${basePrefix}/privacy-policy`}
              className="transition-colors hover:text-white hover:underline underline-offset-4"
            >
              {pickText(UI_STRINGS.footer.privacy, locale)}
            </Link>
            <span aria-hidden="true" className="text-cream/30">
              ·
            </span>
            <Link
              href={`${basePrefix}/legal-transparency`}
              className="transition-colors hover:text-white hover:underline underline-offset-4"
            >
              {pickText(UI_STRINGS.footer.legal, locale)}
            </Link>
          </div>

          <p className="font-bold text-cream/95">
            {locale === "ar" ? "معاً ... نصنع الأمل" : "Together ... We Nurture Hope"}
          </p>
        </div>
      </div>
    </footer>
  );
}
