"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import type { ConverterDefinition } from "@/lib/converters/types";
import { CONVERTER_CATEGORIES } from "@/lib/converters/units";
import { ConverterIcon } from "@/components/ui/ConverterIcon";

const categoryNameMap = new Map(
  CONVERTER_CATEGORIES.map((c) => [c.id, c.shortName])
);

interface ConverterCardProps {
  converter: ConverterDefinition;
  isFavorite?: boolean;
  onToggleFavorite?: (slug: string) => void;
}

export function ConverterCard({
  converter,
  isFavorite = false,
  onToggleFavorite,
}: ConverterCardProps) {
  const categoryLabel = categoryNameMap.get(converter.category) || "Converter";

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700">
      <div>
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/${converter.slug}/`}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-950/60 dark:text-blue-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white"
            aria-label={converter.name}
          >
            <ConverterIcon name={converter.icon} className="h-5 w-5" />
          </Link>

          <div className="flex items-center gap-1.5">
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {categoryLabel}
            </span>
            {onToggleFavorite && (
              <button
                type="button"
                onClick={() => onToggleFavorite(converter.slug)}
                aria-label={
                  isFavorite
                    ? `Remove ${converter.name} from favorites`
                    : `Add ${converter.name} to favorites`
                }
                aria-pressed={isFavorite}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                  isFavorite
                    ? "border-amber-200 bg-amber-50 text-amber-500 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-400"
                    : "border-slate-200 bg-white text-slate-400 hover:text-amber-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500"
                }`}
              >
                <Star
                  className="h-4 w-4"
                  fill={isFavorite ? "currentColor" : "none"}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </div>

        <Link href={`/${converter.slug}/`} className="mt-4 block">
          <h3 className="text-base font-semibold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
            {converter.name}
          </h3>
        </Link>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {converter.description}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
        <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
          {converter.defaultFrom} &rarr; {converter.defaultTo}
        </span>
        <Link
          href={`/${converter.slug}/`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          <span>Convert</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
