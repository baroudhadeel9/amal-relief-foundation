"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Calendar, PlayCircle, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { pickText } from "@/data/content";
import { UI_STRINGS } from "@/data/i18n";
import type { Locale, UpdateItem } from "@/data/types";

const SILK_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function getCoverImageClass(slug: string): {
  wrapperClass: string;
  imageClass: string;
} {
  if (slug === "gaza-bazaar-fundraiser") {
    return {
      wrapperClass: "bg-[#8A938A]/25 p-2",
      imageClass:
        "h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]",
    };
  }
  if (slug === "field-documentation-december-2025") {
    return {
      wrapperClass: "bg-cream",
      imageClass:
        "h-full w-full object-cover object-[50%_58%] transition-transform duration-500 group-hover:scale-[1.04]",
    };
  }
  if (slug === "ramadan-humanitarian-initiative-2026") {
    return {
      wrapperClass: "bg-cream",
      imageClass:
        "h-full w-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-[1.04]",
    };
  }
  return {
    wrapperClass: "bg-cream",
    imageClass:
      "h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]",
  };
}

export function UpdatesExplorer({
  items,
  locale,
}: {
  items: UpdateItem[];
  locale: Locale;
}) {
  const [selectedUpdate, setSelectedUpdate] = useState<UpdateItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();

  const [featured, ...restItems] = items;

  function openUpdateModal(item: UpdateItem) {
    setSelectedUpdate(item);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  function closeModal() {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setSelectedUpdate(null);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setSelectedUpdate(null);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  if (!featured) return null;

  const featuredMedia = getCoverImageClass(featured.slug);

  return (
    <div className="space-y-7">
      {/* 1. Featured Lead Dispatch Card */}
      <motion.article
        initial={
          reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24, scale: 0.99 }
        }
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, ease: SILK_EASE }}
        className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-sand-border bg-white shadow-[0_16px_44px_-22px_rgba(22,75,53,0.16)] transition-colors duration-300 hover:border-forest/35 lg:grid-cols-12"
      >
        <button
          type="button"
          onClick={() => openUpdateModal(featured)}
          aria-label={
            locale === "ar"
              ? `عرض تفاصيل: ${pickText(featured.title, locale)}`
              : `Read dispatch: ${pickText(featured.title, locale)}`
          }
          className={`relative aspect-[16/10] w-full overflow-hidden text-start lg:col-span-6 lg:aspect-auto lg:min-h-[300px] ${featuredMedia.wrapperClass}`}
        >
          <Image
            src={featured.image.src}
            alt={pickText(featured.image.alt, locale)}
            width={featured.image.width}
            height={featured.image.height}
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={featuredMedia.imageClass}
          />
          {featured.embed && (
            <span className="pointer-events-none absolute end-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-forest/92 px-3.5 py-1.5 text-xs font-bold text-white shadow-md backdrop-blur-xs transition-transform duration-300 group-hover:scale-105">
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
              <span>{locale === "ar" ? "مشاهدة الفيديو" : "Watch Video"}</span>
            </span>
          )}
        </button>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-9">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-sage-wash px-3 py-1 text-xs font-bold text-forest">
                {pickText(featured.categoryLabel, locale)}
              </span>
              <time
                dateTime={featured.isoDate}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted"
              >
                <Calendar className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                <span>{pickText(featured.dateLabel, locale)}</span>
              </time>
            </div>

            <h3 className="mt-4 text-xl font-extrabold leading-snug text-forest sm:text-2xl">
              <button
                type="button"
                onClick={() => openUpdateModal(featured)}
                className="text-start hover:underline underline-offset-4"
              >
                {pickText(featured.title, locale)}
              </button>
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-charcoal/85 sm:text-base">
              {pickText(featured.summary, locale)}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-sand-border/80 pt-5">
            <button
              type="button"
              onClick={() => openUpdateModal(featured)}
              className="btn-sheen inline-flex min-h-[42px] items-center gap-2 rounded-full bg-forest px-5 py-2 text-xs font-bold text-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep active:scale-[0.98] sm:text-sm"
            >
              <span>{pickText(UI_STRINGS.readMore, locale)}</span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </button>

            {featured.externalUrl && (
              <a
                href={featured.externalUrl.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-sand-border bg-ivory px-4 py-1.5 text-xs font-bold text-forest transition-colors hover:border-forest hover:bg-cream"
              >
                <span>{pickText(featured.externalUrl.label, locale)}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </motion.article>

      {/* 2. Supporting 3-Column Editorial Dispatch Cards */}
      {restItems.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {restItems.map((item, idx) => {
            const mediaStyle = getCoverImageClass(item.slug);
            return (
              <motion.article
                key={item.slug}
                initial={
                  reduced
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 24, scale: 0.98 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={
                  reduced
                    ? undefined
                    : { y: -5, transition: { duration: 0.25, ease: SILK_EASE } }
                }
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: SILK_EASE,
                }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-border bg-white shadow-[0_12px_34px_-18px_rgba(22,75,53,0.14)] transition-colors duration-300 hover:border-forest/40 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => openUpdateModal(item)}
                  aria-label={
                    locale === "ar"
                      ? `عرض تفاصيل: ${pickText(item.title, locale)}`
                      : `Read dispatch: ${pickText(item.title, locale)}`
                  }
                  className={`relative block aspect-[16/10] w-full overflow-hidden text-start ${mediaStyle.wrapperClass}`}
                >
                  <Image
                    src={item.image.src}
                    alt={pickText(item.image.alt, locale)}
                    width={item.image.width}
                    height={item.image.height}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={mediaStyle.imageClass}
                  />
                  {item.embed && (
                    <span className="pointer-events-none absolute end-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-forest/92 px-3 py-1 text-[11px] font-bold text-white shadow-sm backdrop-blur-xs transition-transform duration-300 group-hover:scale-105">
                      <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{locale === "ar" ? "فيديو" : "Video"}</span>
                    </span>
                  )}
                </button>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-sage-wash px-2.5 py-0.5 text-[11px] font-bold text-forest">
                        {pickText(item.categoryLabel, locale)}
                      </span>
                      <time
                        dateTime={item.isoDate}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted"
                      >
                        <Calendar className="h-3 w-3 text-sage" aria-hidden="true" />
                        <span>{pickText(item.dateLabel, locale)}</span>
                      </time>
                    </div>

                    <h3 className="mt-3 text-lg font-extrabold leading-snug text-forest">
                      <button
                        type="button"
                        onClick={() => openUpdateModal(item)}
                        className="text-start hover:underline underline-offset-4"
                      >
                        {pickText(item.title, locale)}
                      </button>
                    </h3>

                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-charcoal/80 sm:text-sm">
                      {pickText(item.summary, locale)}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-sand-border/80 pt-4">
                    <button
                      type="button"
                      onClick={() => openUpdateModal(item)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-extrabold text-forest hover:underline underline-offset-4 sm:text-sm"
                    >
                      <span>{pickText(UI_STRINGS.readMore, locale)}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </button>

                    {item.externalUrl && (
                      <a
                        href={item.externalUrl.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-sand-border bg-ivory px-3 py-1 text-[11px] font-bold text-forest transition-colors hover:border-forest hover:bg-cream"
                      >
                        <span>{pickText(item.externalUrl.label, locale)}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Accessible Modal Reader for Published Updates & Video Dispatches */}
      <dialog
        ref={dialogRef}
        aria-label={
          selectedUpdate
            ? pickText(selectedUpdate.title, locale)
            : locale === "ar"
            ? "تفاصيل التحديث"
            : "Dispatch details"
        }
        className="lightbox-dialog overflow-hidden shadow-2xl"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
      >
        {selectedUpdate && (
          <div className="flex max-h-[88dvh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-sand-border bg-cream px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-bold tracking-wider uppercase text-sage">
                  {pickText(selectedUpdate.categoryLabel, locale)} ·{" "}
                  {pickText(selectedUpdate.dateLabel, locale)}
                </p>
                <h3 className="mt-0.5 text-lg font-extrabold text-forest sm:text-xl">
                  {pickText(selectedUpdate.title, locale)}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                autoFocus
                aria-label={locale === "ar" ? "إغلاق النافذة" : "Close reader"}
                className="inline-flex min-h-[42px] min-w-[42px] shrink-0 items-center justify-center rounded-md border border-sand-border bg-white text-forest hover:bg-ivory"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-5 overflow-y-auto bg-ivory p-5 sm:p-7">
              {selectedUpdate.embed ? (
                <div className="aspect-video w-full overflow-hidden rounded-xl border border-sand-border bg-charcoal">
                  <iframe
                    src={selectedUpdate.embed.url}
                    title={pickText(selectedUpdate.embed.title, locale)}
                    className="h-full w-full border-0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="overflow-hidden rounded-xl border border-sand-border bg-white">
                  <Image
                    src={selectedUpdate.image.src}
                    alt={pickText(selectedUpdate.image.alt, locale)}
                    width={selectedUpdate.image.width}
                    height={selectedUpdate.image.height}
                    className="max-h-[46dvh] w-full bg-cream object-contain"
                  />
                </div>
              )}

              <p className="text-base font-medium leading-relaxed text-forest">
                {pickText(selectedUpdate.summary, locale)}
              </p>

              <div className="space-y-3 text-sm leading-relaxed text-charcoal/90">
                {(locale === "ar"
                  ? selectedUpdate.body.ar
                  : selectedUpdate.body.en
                ).map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            {selectedUpdate.externalUrl && (
              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-sand-border bg-white px-5 py-4 sm:px-6">
                <a
                  href={selectedUpdate.externalUrl.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
                >
                  <span>{pickText(selectedUpdate.externalUrl.label, locale)}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
