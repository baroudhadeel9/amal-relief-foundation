"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2, Info, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { StaggerCard } from "@/components/MotionPrimitives";
import { pickText } from "@/data/content";
import { UI_STRINGS } from "@/data/i18n";
import type { Locale, ProjectItem } from "@/data/types";

export function InitiativeShowcase({
  projects,
  locale,
}: {
  projects: ProjectItem[];
  locale: Locale;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  function openProjectModal(project: ProjectItem) {
    setSelected(project);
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
    setSelected(null);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setSelected(null);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  return (
    <>
      {/* 3-Column Clean Project Cards */}
      <div className="mt-9 grid grid-cols-1 gap-7 md:grid-cols-3">
        {projects.map((project, index) => (
          <StaggerCard key={project.slug} delay={index * 0.06} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-border bg-white shadow-[0_12px_34px_-16px_rgba(22,75,53,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-forest/40 hover:shadow-lg">
              <button
                type="button"
                onClick={() => openProjectModal(project)}
                aria-label={
                  locale === "ar"
                    ? `عرض تفاصيل ${pickText(project.name, locale)}`
                    : `View details for ${pickText(project.name, locale)}`
                }
                className="relative block aspect-[16/10] w-full overflow-hidden bg-cream text-start"
              >
                <Image
                  src={project.image.src}
                  alt={pickText(project.image.alt, locale)}
                  width={project.image.width}
                  height={project.image.height}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-lg font-extrabold tracking-tight text-forest sm:text-xl">
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      className="text-start hover:underline underline-offset-4"
                    >
                      {pickText(project.name, locale)}
                    </button>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-charcoal/80 sm:text-sm">
                    {pickText(project.summary, locale)}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-sand-border/80 pt-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={project.donateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-extrabold text-forest hover:underline underline-offset-4"
                    >
                      <span>{pickText(UI_STRINGS.donateButton, locale)}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </a>

                    {project.websiteUrl && (
                      <a
                        href={project.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-forest/25 bg-cream px-3 py-1 text-xs font-bold text-forest transition-colors hover:border-forest hover:bg-forest/5"
                      >
                        <span>{locale === "ar" ? "زيارة الموقع" : "Visit Website"}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => openProjectModal(project)}
                    className="inline-flex min-h-[36px] items-center rounded-full border border-sand-border bg-ivory px-3.5 py-1 text-xs font-bold text-forest transition-colors hover:border-forest hover:bg-cream"
                  >
                    {pickText(UI_STRINGS.learnMore, locale)}
                  </button>
                </div>
              </div>
            </article>
          </StaggerCard>
        ))}
      </div>

      {/* In-Page Accessible Modal Reader for Full Initiative Brief */}
      <dialog
        ref={dialogRef}
        aria-label={
          selected
            ? pickText(selected.name, locale)
            : locale === "ar"
            ? "تفاصيل المبادرة"
            : "Initiative details"
        }
        className="lightbox-dialog overflow-hidden shadow-2xl"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
      >
        {selected && (
          <div className="flex max-h-[88dvh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-sand-border bg-cream px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-bold tracking-wider uppercase text-sage">
                  {pickText(selected.shortTag, locale)}
                </p>
                <h3 className="mt-0.5 text-xl font-extrabold text-forest sm:text-2xl">
                  {pickText(selected.name, locale)}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                autoFocus
                aria-label={locale === "ar" ? "إغلاق التفاصيل" : "Close details"}
                className="inline-flex min-h-[42px] min-w-[42px] shrink-0 items-center justify-center rounded-md border border-sand-border bg-white text-forest hover:bg-ivory"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto bg-ivory p-5 sm:p-7">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="md:col-span-5">
                  <div className="overflow-hidden rounded-xl border border-sand-border bg-white">
                    <Image
                      src={selected.image.src}
                      alt={pickText(selected.image.alt, locale)}
                      width={selected.image.width}
                      height={selected.image.height}
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                </div>

                <div className="space-y-4 md:col-span-7">
                  <div>
                    <p className="text-xs font-bold tracking-wider uppercase text-sage">
                      {locale === "ar" ? "الغرض الإنساني" : "Purpose"}
                    </p>
                    <p className="mt-1.5 text-base font-medium leading-relaxed text-forest">
                      {pickText(selected.purpose, locale)}
                    </p>
                  </div>

                  <div className="space-y-3 text-sm leading-relaxed text-charcoal/90">
                    {(locale === "ar"
                      ? selected.details.ar
                      : selected.details.en
                    ).map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>

                  <ul className="space-y-2 rounded-xl border border-sand-border bg-white p-4">
                    {(locale === "ar"
                      ? selected.verifiedHighlights.ar
                      : selected.verifiedHighlights.en
                    ).map((highlight, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm font-medium text-charcoal"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-start gap-2.5 rounded-lg border border-sand-border bg-cream px-4 py-3 text-xs leading-relaxed text-charcoal/85">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                      aria-hidden="true"
                    />
                    <p>{pickText(selected.transparencyNote, locale)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sand-border bg-white px-5 py-4 sm:px-6">
              <p className="text-xs text-muted">
                {pickText(UI_STRINGS.externalZeffyNote, locale)}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {selected.websiteUrl && (
                  <a
                    href={selected.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/30 bg-ivory px-5 py-2.5 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-cream"
                  >
                    <span>{locale === "ar" ? "زيارة الموقع" : "Visit Website"}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={selected.donateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
                >
                  <span>{pickText(selected.ctaLabel, locale)}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
