"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Globe,
  Search,
  Sparkles,
  Star,
  X,
  Zap,
} from "lucide-react";
import { CONVERTER_CATEGORIES } from "@/lib/converters/units";
import {
  ALL_CONVERTERS,
  getConverterBySlug,
  getPopularConverters,
} from "@/lib/converters/registry";
import type { ConverterCategoryId } from "@/lib/converters/types";
import { ConverterCard } from "@/components/converters/ConverterCard";
import { ConverterIcon } from "@/components/ui/ConverterIcon";
import {
  getFavoriteConverters,
  getRecentConverters,
  toggleFavoriteConverter,
} from "@/lib/storage/preferences";
import { AdBanner } from "@/components/ads/AdBanner";

const POPULAR_SEARCHES = [
  "kg to lbs",
  "meter to feet",
  "celsius to fahrenheit",
  "acre to square feet",
  "mb to gb",
  "guntha to acre",
  "pressure",
];

const PLATFORM_BENEFITS = [
  { icon: Sparkles, label: "60 Free Converters" },
  { icon: CheckCircle2, label: "NIST & BIPM Accuracy" },
  { icon: Zap, label: "Instant Client-Side Math" },
  { icon: Globe, label: "US, UK & Indian Standards" },
];

export function HomeDirectory() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    ConverterCategoryId | "all"
  >("all");
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);
  const [favoriteSlugs, setFavoriteSlugs] = useState<string[]>([]);

  useEffect(() => {
    setRecentSlugs(getRecentConverters());
    setFavoriteSlugs(getFavoriteConverters());
  }, []);

  const handleToggleFavorite = (slug: string) => {
    const updated = toggleFavoriteConverter(slug);
    setFavoriteSlugs(updated);
  };

  const popularConverters = useMemo(() => getPopularConverters(), []);

  const recentConverters = useMemo(
    () =>
      recentSlugs
        .map((s) => getConverterBySlug(s))
        .filter((c): c is NonNullable<typeof c> => Boolean(c)),
    [recentSlugs]
  );

  const favoriteConverters = useMemo(
    () =>
      favoriteSlugs
        .map((s) => getConverterBySlug(s))
        .filter((c): c is NonNullable<typeof c> => Boolean(c)),
    [favoriteSlugs]
  );

  const filteredConverters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_CONVERTERS.filter((c) => {
      const matchesCat =
        selectedCategory === "all" || c.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const isFiltering = query.trim().length > 0 || selectedCategory !== "all";

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-14 sm:py-18 lg:py-20 dark:border-slate-800 dark:bg-slate-950">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full stroke-slate-200/70 [mask-image:radial-gradient(60%_60%_at_50%_20%,white,transparent)] dark:stroke-slate-800/50"
        >
          <defs>
            <pattern
              id="hero-grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path d="M 40 0 L 0 0 0 40" fill="none" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>ToolVedika Converter Tools</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Free Online Unit Converters
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Convert length, weight, temperature, area, volume, speed, digital
            storage and engineering units instantly with free online conversion
            tools.
          </p>

          {/* Instant Tool Search */}
          <div className="mx-auto mt-8 max-w-2xl">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 60 converters (e.g., kg to lbs, meter to feet, guntha, MB to GB)..."
                aria-label="Search unit converters"
                className="h-13 w-full rounded-2xl border border-slate-300 bg-white pl-12 pr-10 text-base text-slate-900 shadow-sm placeholder-slate-400 transition-colors focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-blue-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="font-medium text-slate-500 dark:text-slate-400">
                Popular:
              </span>
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-700"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-7 text-xs font-medium text-slate-600 sm:text-sm dark:border-slate-800 dark:text-slate-400">
            {PLATFORM_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <li
                  key={benefit.label}
                  className="inline-flex items-center gap-1.5"
                >
                  <Icon
                    className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{benefit.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdBanner placement="heroBelow" variant="horizontal" />
      </div>

      {/* Category Filter Pills */}
      <section
        aria-label="Filter converters by category"
        className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8"
      >
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              selectedCategory === "all"
                ? "bg-blue-600 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            All Categories ({ALL_CONVERTERS.length})
          </button>
          {CONVERTER_CATEGORIES.map((cat) => {
            const count = ALL_CONVERTERS.filter(
              (c) => c.category === cat.id
            ).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-blue-600 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <ConverterIcon name={cat.icon} className="h-3.5 w-3.5" />
                <span>{cat.shortName}</span>
                <span className="opacity-70">({count})</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filtered Search / Category View */}
      {isFiltering ? (
        <section
          aria-labelledby="filtered-heading"
          className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2
              id="filtered-heading"
              className="text-xl font-bold text-slate-900 dark:text-white"
            >
              Matching Converters ({filteredConverters.length})
            </h2>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
              className="text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Reset filters
            </button>
          </div>
          {filteredConverters.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="text-base font-medium text-slate-700 dark:text-slate-300">
                No converters matched &ldquo;{query}&rdquo;.
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try searching by unit name or symbol (e.g., meter, kg, psi,
                acre, MiB).
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredConverters.map((converter) => (
                <ConverterCard
                  key={converter.id}
                  converter={converter}
                  isFavorite={favoriteSlugs.includes(converter.slug)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Favorites (if any saved) */}
          {favoriteConverters.length > 0 && (
            <section
              aria-labelledby="favorites-heading"
              className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8"
            >
              <div className="mb-5 flex items-center gap-2">
                <Star
                  className="h-5 w-5 text-amber-500"
                  fill="currentColor"
                  aria-hidden="true"
                />
                <h2
                  id="favorites-heading"
                  className="text-xl font-bold text-slate-900 dark:text-white"
                >
                  Favorite Converters
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {favoriteConverters.map((converter) => (
                  <ConverterCard
                    key={converter.id}
                    converter={converter}
                    isFavorite={true}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Recently Used (if any) */}
          {recentConverters.length > 0 && (
            <section
              aria-labelledby="recent-heading"
              className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8"
            >
              <div className="mb-5 flex items-center gap-2">
                <Clock
                  className="h-5 w-5 text-blue-600 dark:text-blue-400"
                  aria-hidden="true"
                />
                <h2
                  id="recent-heading"
                  className="text-xl font-bold text-slate-900 dark:text-white"
                >
                  Recently Used Converters
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {recentConverters.slice(0, 4).map((converter) => (
                  <Link
                    key={converter.id}
                    href={`/${converter.slug}/`}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-blue-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                      <ConverterIcon name={converter.icon} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {converter.name}
                      </div>
                      <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {converter.defaultFrom} &rarr; {converter.defaultTo}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Popular Converters */}
          <section
            aria-labelledby="popular-heading"
            className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
          >
            <div className="mb-6 flex items-end justify-between">
              <div>
                <h2
                  id="popular-heading"
                  className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
                >
                  Popular Unit Converters
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  Most frequently used length, weight, temperature, land area,
                  and digital storage converters.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {popularConverters.map((converter) => (
                <ConverterCard
                  key={converter.id}
                  converter={converter}
                  isFavorite={favoriteSlugs.includes(converter.slug)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          </section>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AdBanner placement="midContent" variant="responsive" />
          </div>

          {/* Category-based Converter Listings */}
          <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 lg:px-8">
            {CONVERTER_CATEGORIES.map((category) => {
              const items = ALL_CONVERTERS.filter(
                (c) => c.category === category.id
              );
              return (
                <section
                  key={category.id}
                  id={category.id}
                  aria-labelledby={`cat-${category.id}`}
                  className="scroll-mt-24"
                >
                  <div className="mb-6 flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                      <ConverterIcon name={category.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <h2
                        id={`cat-${category.id}`}
                        className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
                      >
                        {category.name} ({items.length})
                      </h2>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((converter) => (
                      <ConverterCard
                        key={converter.id}
                        converter={converter}
                        isFavorite={favoriteSlugs.includes(converter.slug)}
                        onToggleFavorite={handleToggleFavorite}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
