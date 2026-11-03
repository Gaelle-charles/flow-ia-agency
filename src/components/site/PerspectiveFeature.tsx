import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { perspective, perspectivePromoCopy } from "@/content/perspectives";
import { useI18n } from "@/lib/i18n-context";

export function PerspectiveFeature() {
  const { locale } = useI18n();
  const copy = perspectivePromoCopy[locale];

  return (
    <article className="perspective-feature" aria-labelledby="perspective-feature-title">
      <Link
        to={perspective.path}
        tabIndex={-1}
        aria-hidden="true"
        className="perspective-feature-cover"
      >
        <img
          src={perspective.cover}
          alt=""
          width="744"
          height="1053"
          loading="lazy"
          decoding="async"
        />
      </Link>
      <div className="min-w-0 py-1 sm:py-3">
        <p className="field-label text-accent">{copy.eyebrow}</p>
        <h2
          id="perspective-feature-title"
          className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.045em] text-foreground"
        >
          <Link to={perspective.path} className="transition-colors hover:text-accent" lang="fr">
            {copy.title}
          </Link>
        </h2>
        <p className="mt-4 max-w-[55ch] text-sm leading-7 text-muted-foreground sm:text-base">
          {copy.body}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            to={perspective.path}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent underline-offset-4 hover:underline"
          >
            {copy.read}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <span className="text-xs text-muted-foreground">{copy.time}</span>
        </div>
      </div>
    </article>
  );
}
