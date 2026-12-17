"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, HeartHandshake, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SITE_META } from "@/data/content";
import { getSwitchLocalePath } from "@/data/i18n";
import type { Locale } from "@/data/types";
import { getMessages } from "@/lib/messages";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getMessages(locale).header;
  const pathname = usePathname() || `/${locale}`;
  const isLanding = pathname === `/${locale}` || pathname === `/${locale}/`;
  const otherLocale: Locale = locale === "en" ? "ar" : "en";
  const switchHref = getSwitchLocalePath(pathname, otherLocale);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  const basePrefix = `/${locale}`;

  function openDrawer() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setDrawerOpen(true);
    }
  }

  function closeDrawer() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
      setDrawerOpen(false);
    }
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => setDrawerOpen(false);
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  useEffect(() => {
    closeDrawer();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isLanding) return;

    const sectionIds = Array.from(new Set(t.nav.map((n) => n.sectionId)));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -52% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isLanding, t.nav]);

  function getNavHref(sectionId: string): string {
    return isLanding ? `#${sectionId}` : `${basePrefix}#${sectionId}`;
  }

  function isNavItemActive(itemKey: string, sectionId: string): boolean {
    if (!isLanding) return false;
    if (itemKey === "news") return false;
    return activeSection === sectionId;
  }

  const topHeroSeamless = isLanding && !scrolled;

  return (
    <header
      className={`${
        isLanding ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-40 transition-all duration-300 ${
        topHeroSeamless
          ? "border-b border-transparent bg-transparent"
          : "border-b border-sand-border bg-cream/95 shadow-[0_10px_30px_-14px_rgba(22,75,53,0.14)] backdrop-blur-md"
      }`}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 start-3 z-50 rounded-md bg-forest px-4 py-2 text-sm font-semibold text-white shadow-md"
      >
        {t.skipToContent}
      </a>

      <div
        className={`mx-auto flex max-w-[1380px] items-center justify-between gap-3 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "py-2" : "py-2.5"
        }`}
      >
        {/* Pure Official Brand Emblem — Clear, balanced, unboxed directly on Warm Cream */}
        <Link
          href={isLanding ? "#home" : basePrefix}
          aria-label={t.brandName}
          className="group flex shrink-0 items-center rounded-xl py-0.5 transition-transform duration-200 hover:scale-[1.02]"
        >
          <Image
            src="/brand/amal-logo-transparent.png"
            alt={t.brandName}
            width={160}
            height={160}
            priority
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled ? "h-12 sm:h-14" : "h-13 sm:h-[66px]"
            }`}
          />
        </Link>

        {/* Spacious Editorial Navigation */}
        <nav
          aria-label={t.primaryNavLabel}
          className="scrollspy-nav hidden items-center lg:flex"
        >
          <ul className="flex items-center gap-1 xl:gap-2">
            {t.nav.map((item) => {
              const active = isNavItemActive(item.key, item.sectionId);
              return (
                <li key={item.key} className="shrink-0">
                  <Link
                    href={getNavHref(item.sectionId)}
                    onClick={() => isLanding && setActiveSection(item.sectionId)}
                    aria-current={active ? "true" : undefined}
                    className={`group relative inline-flex min-h-[42px] items-center whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors xl:px-3.5 xl:text-[15px] ${
                      active
                        ? "target-current text-forest"
                        : "text-charcoal/90 hover:bg-ivory/75 hover:text-forest"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-3 bottom-1.5 h-[2px] rounded-full bg-forest transition-transform duration-200 ${
                        active
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-75"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions: Language Switcher + Prominent Donate CTA + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Segmented EN | AR Switch Pill + Pill Donate CTA + Mobile Menu */}
          <Link
            href={switchHref}
            hrefLang={otherLocale}
            aria-label={t.switchLanguageAria}
            className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap rounded-full border border-sand-border bg-white/90 px-3 py-1.5 text-xs font-bold text-forest transition-colors hover:border-forest hover:bg-white sm:min-h-[40px] sm:px-3.5"
          >
            <Globe className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
            <span className={locale === "en" ? "text-forest" : "text-muted/75"}>EN</span>
            <span aria-hidden="true" className="text-sand-border">|</span>
            <span className={locale === "ar" ? "text-forest" : "text-muted/75"}>AR</span>
          </Link>

          <a
            href={SITE_META.donationLinks.general}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full bg-forest px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-md sm:min-h-[42px] sm:gap-2 sm:px-5 sm:text-sm"
          >
            <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">{t.donateShort}</span>
            <span className="hidden sm:inline">{t.donateNow}</span>
          </a>

          <button
            type="button"
            onClick={openDrawer}
            aria-expanded={drawerOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={t.menuOpen}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-sand-border bg-ivory p-2 text-forest transition-colors hover:bg-white sm:min-h-[44px] sm:min-w-[44px] lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-navigation-drawer"
        aria-label={t.primaryNavLabel}
        className="mobile-nav-dialog"
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeDrawer();
          }
        }}
      >
        <div className="ms-auto flex h-full w-full max-w-sm flex-col justify-between border-s border-sand-border bg-ivory p-6 shadow-2xl">
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3 border-b border-sand-border pb-4">
              <Image
                src="/brand/amal-logo-transparent.png"
                alt={t.brandName}
                width={64}
                height={64}
                className="h-14 w-auto object-contain"
              />
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label={t.menuClose}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-sand-border bg-white text-forest hover:bg-cream"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label={t.primaryNavLabel}>
              <ul className="space-y-1">
                {t.nav.map((item) => {
                  const active = isNavItemActive(item.key, item.sectionId);
                  return (
                    <li key={item.key}>
                      <Link
                        href={getNavHref(item.sectionId)}
                        aria-current={active ? "true" : undefined}
                        onClick={() => {
                          if (isLanding) setActiveSection(item.sectionId);
                          closeDrawer();
                        }}
                        className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 text-base font-semibold transition-colors ${
                          active
                            ? "bg-forest text-white"
                            : "text-charcoal hover:bg-cream hover:text-forest"
                        }`}
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="space-y-3 border-t border-sand-border pt-5">
            <a
              href={SITE_META.donationLinks.general}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-forest px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-forest-deep"
            >
              <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              <span>{t.donateNow}</span>
            </a>

            <Link
              href={switchHref}
              hrefLang={otherLocale}
              onClick={closeDrawer}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-sand-border bg-white px-4 py-2.5 text-sm font-semibold text-forest hover:bg-cream"
            >
              <Globe className="h-4 w-4 text-sage" aria-hidden="true" />
              <span>{t.switchLanguageLabel}</span>
            </Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
