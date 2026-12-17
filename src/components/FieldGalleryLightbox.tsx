"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, MapPin, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { pickText } from "@/data/content";
import type { GalleryPhoto, Locale } from "@/data/types";

export function FieldGalleryLightbox({
  photos,
  locale,
}: {
  photos: GalleryPhoto[];
  locale: Locale;
}) {
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const previewStrip = photos.slice(0, 4);

  function openPhoto(idx: number) {
    setActiveIndex(idx);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  function closeLightbox() {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setActiveIndex(null);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setActiveIndex(null);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const currentPhoto = activeIndex !== null ? photos[activeIndex] : null;

  function showPrev() {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + photos.length) % photos.length);
  }

  function showNext() {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % photos.length);
  }

  const mosaicSlotClass = (idx: number): string => {
    if (idx === 0) {
      return "lg:col-start-1 lg:col-span-4 lg:row-start-1 lg:row-span-2";
    }
    if (idx === 1) {
      return "lg:col-start-5 lg:col-span-4 lg:row-start-1";
    }
    if (idx === 2) {
      return "lg:col-start-5 lg:col-span-4 lg:row-start-2";
    }
    return "lg:col-start-9 lg:col-span-4 lg:row-start-1 lg:row-span-2";
  };

  const imageFramingClass = (id: string): string => {
    if (id === "mohammad-gaza") return "object-[50%_22%]";
    if (id === "gaza-coastal-camp") return "object-[50%_54%]";
    if (id === "gaza-education-hub-field") return "object-[50%_25%]";
    return "object-center";
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[250px_250px]">
        {previewStrip.map((photo, idx) => {
          const isTall = idx === 0 || idx === 3;
          return (
            <motion.figure
              key={photo.id}
              initial={
                reduced
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 24, scale: 0.98 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={
                reduced
                  ? undefined
                  : { y: -4, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } }
              }
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.075,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group overflow-hidden rounded-2xl bg-forest/10 shadow-[0_18px_40px_-22px_rgba(22,75,53,0.3)] ${mosaicSlotClass(
                idx
              )}`}
            >
              <button
                type="button"
                onClick={() => openPhoto(idx)}
                aria-label={
                  locale === "ar"
                    ? `تكبير الصورة: ${pickText(photo.caption, locale)}`
                    : `Enlarge photograph: ${pickText(photo.caption, locale)}`
                }
                className={`relative block w-full overflow-hidden text-start ${
                  isTall
                    ? "aspect-[4/5] lg:aspect-auto lg:h-full"
                    : "aspect-[4/3] lg:aspect-auto lg:h-full"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={pickText(photo.alt, locale)}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05] ${imageFramingClass(
                    photo.id
                  )}`}
                />

                {/* Soft Editorial Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                />

                {photo.dateNote && (
                  <span className="pointer-events-none absolute top-3 start-3 inline-flex items-center gap-1 rounded-full bg-ivory/92 px-3 py-1 text-[11px] font-bold text-forest shadow-xs backdrop-blur-xs">
                    <MapPin className="h-3 w-3 text-sage" aria-hidden="true" />
                    <span>{pickText(photo.dateNote, locale)}</span>
                  </span>
                )}

                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
                  <p className="line-clamp-2 text-xs font-medium leading-snug text-white/95 transition-all duration-300 lg:translate-y-1.5 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    {pickText(photo.caption, locale)}
                  </p>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ivory/92 text-forest shadow-sm backdrop-blur-xs transition-transform duration-300 group-hover:scale-110">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </motion.figure>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={
          currentPhoto
            ? pickText(currentPhoto.caption, locale)
            : locale === "ar"
            ? "عارض الصور"
            : "Photograph viewer"
        }
        className="lightbox-dialog overflow-hidden shadow-2xl"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
      >
        {currentPhoto && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-sand-border bg-cream px-5 py-3">
              <p className="text-sm font-semibold text-forest">
                {currentPhoto.dateNote
                  ? pickText(currentPhoto.dateNote, locale)
                  : ""}
              </p>
              <button
                type="button"
                onClick={closeLightbox}
                autoFocus
                aria-label={locale === "ar" ? "إغلاق الصورة" : "Close photograph"}
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-sand-border bg-white text-forest hover:bg-ivory"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex max-h-[68dvh] items-center justify-center bg-charcoal/95 p-2 sm:p-4">
              <Image
                src={currentPhoto.src}
                alt={pickText(currentPhoto.alt, locale)}
                width={currentPhoto.width}
                height={currentPhoto.height}
                className="max-h-[62dvh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-col items-start justify-between gap-4 border-t border-sand-border bg-ivory px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-sm leading-relaxed text-charcoal">
                {pickText(currentPhoto.caption, locale)}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label={locale === "ar" ? "الصورة السابقة" : "Previous photograph"}
                  className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-md border border-sand-border bg-white text-forest hover:bg-cream"
                >
                  <ChevronLeft
                    className="h-5 w-5 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label={locale === "ar" ? "الصورة التالية" : "Next photograph"}
                  className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-md border border-sand-border bg-white text-forest hover:bg-cream"
                >
                  <ChevronRight
                    className="h-5 w-5 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
