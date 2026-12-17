import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pickText } from "@/data/content";
import { UI_STRINGS } from "@/data/i18n";
import type { Locale, ProjectItem } from "@/data/types";

export function InitiativeCard({
  project,
  locale,
}: {
  project: ProjectItem;
  locale: Locale;
}) {
  return (
    <article className="brand-outline-card group flex flex-col overflow-hidden rounded-xl border border-sand-border bg-white transition-all duration-300 hover:border-forest/40 hover:shadow-md">
      <Link
        href={`/${locale}/projects/${project.slug}`}
        className="relative block aspect-square w-full overflow-hidden bg-cream"
      >
        <Image
          src={project.image.src}
          alt={pickText(project.image.alt, locale)}
          width={project.image.width}
          height={project.image.height}
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-xs font-bold tracking-wide uppercase text-sage">
            {pickText(project.shortTag, locale)}
          </p>
          <h3 className="mt-2 text-xl font-bold tracking-tight text-forest">
            <Link
              href={`/${locale}/projects/${project.slug}`}
              className="hover:underline underline-offset-4"
            >
              {pickText(project.name, locale)}
            </Link>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/85">
            {pickText(project.summary, locale)}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-sand-border pt-5">
          <a
            href={project.donateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-md bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
          >
            <span>{pickText(project.ctaLabel, locale)}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <Link
            href={`/${locale}/projects/${project.slug}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-sand-border bg-ivory px-3.5 py-2.5 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-cream"
          >
            <span>{pickText(UI_STRINGS.learnMore, locale)}</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
