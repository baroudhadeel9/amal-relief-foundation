"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";
import type { Locale } from "@/data/types";

export function FieldVideoCard({
  embedUrl,
  title,
  posterSrc,
  posterAlt,
  posterWidth,
  posterHeight,
  badgeText,
  locale,
  aspectClass = "aspect-[9/16]",
}: {
  embedUrl: string;
  title: string;
  posterSrc: string;
  posterAlt: string;
  posterWidth: number;
  posterHeight: number;
  badgeText: string;
  locale: Locale;
  aspectClass?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const autoplayUrl = embedUrl.includes("?")
    ? `${embedUrl}&autoplay=1`
    : `${embedUrl}?autoplay=1`;

  return (
    <div className={`relative w-full overflow-hidden rounded-xl border border-sand-border bg-charcoal ${aspectClass}`}>
      {!playing ? (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={
            locale === "ar" ? `تشغيل الفيديو: ${title}` : `Play video: ${title}`
          }
          className="group relative flex h-full w-full items-center justify-center text-start"
        >
          <Image
            src={posterSrc}
            alt={posterAlt}
            width={posterWidth}
            height={posterHeight}
            loading="lazy"
            className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-transparent" />
          <span className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full border border-cream/50 bg-forest/90 text-white shadow-lg transition-transform group-hover:scale-105">
            <Play className="ms-0.5 h-6 w-6 fill-current" aria-hidden="true" />
          </span>
          <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-white">
            <p className="text-xs font-bold tracking-wider uppercase text-cream/85">
              {badgeText}
            </p>
            <p className="mt-1 text-base font-bold leading-snug">{title}</p>
          </div>
        </button>
      ) : (
        <iframe
          src={autoplayUrl}
          title={title}
          className="h-full w-full border-0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  );
}
