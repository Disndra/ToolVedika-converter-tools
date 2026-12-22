import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Lightbulb } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import {
  ALL_CONVERTERS,
  getConverterBySlug,
  getRelatedConverters,
} from "@/lib/converters/registry";
import { CONVERTER_CATEGORIES, UNITS } from "@/lib/converters/units";
import { convertValue } from "@/lib/converters/engine";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ConverterWorkspace } from "@/components/converters/ConverterWorkspace";
import { AdBanner } from "@/components/ads/AdBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConverterIcon } from "@/components/ui/ConverterIcon";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_CONVERTERS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const converter = getConverterBySlug(slug);
  if (!converter) return {};

  const canonicalPath = `/${converter.slug}/`;
  const baseUrl = siteConfig.url.replace(/\/+$/, "");

  return {
    title: converter.seoTitle,
    description: converter.seoDescription,
    keywords: converter.keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      url: `${baseUrl}${canonicalPath}`,
      siteName: siteConfig.siteName,
      title: converter.seoTitle,
      description: converter.seoDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: converter.seoTitle,
      description: converter.seoDescription,
    },
  };
}

export default async function ConverterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const converter = getConverterBySlug(slug);
  if (!converter) {
    notFound();
  }

  const category = CONVERTER_CATEGORIES.find(
    (cat) => cat.id === converter.category
  );
  const related = getRelatedConverters(converter);
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const pageUrl = `${baseUrl}/${converter.slug}/`;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Converter Tools",
        item: `${baseUrl}/`,
      },
      ...(category
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: category.name,
              item: `${baseUrl}/#${category.id}`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: category ? 3 : 2,
        name: converter.name,
        item: pageUrl,
      },
    ],
  };

  const webAppLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: converter.name,
    url: pageUrl,
    description: converter.seoDescription,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <>
      <JsonLd data={[breadcrumbLd, webAppLd]} />

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Unit Converters", href: "/" },
            ...(category
              ? [{ label: category.shortName, href: `/#${category.id}` }]
              : []),
            { label: converter.name },
          ]}
        />

        {/* Page Header */}
        <header className="mb-7">
          <div className="flex items-start gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
              <ConverterIcon name={converter.icon} className="h-6 w-6" />
            </span>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl dark:text-white">
                {converter.name}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {converter.description}
              </p>
            </div>
          </div>
        </header>

        {/* Interactive Converter Workspace */}
        <ConverterWorkspace converter={converter} />

        {/* Ad Placement kept away from interactive controls */}
        <AdBanner placement="toolBelow" variant="responsive" />

        {/* How to Use & Practical Examples */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section
            aria-labelledby="how-to-use-heading"
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2
                className="h-5 w-5 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <h2
                id="how-to-use-heading"
                className="text-lg font-bold text-slate-900 dark:text-white"
              >
                How to Use This Converter
              </h2>
            </div>
            <ol className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              {converter.howToUse.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="examples-heading"
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2">
              <Lightbulb
                className="h-5 w-5 text-amber-500"
                aria-hidden="true"
              />
              <h2
                id="examples-heading"
                className="text-lg font-bold text-slate-900 dark:text-white"
              >
                Practical Examples
              </h2>
            </div>
            <div className="mt-4 space-y-3">
              {converter.examples.map((ex, i) => {
                const fromU = UNITS[ex.fromUnit];
                const toU = UNITS[ex.toUnit];
                const computed = convertValue(ex.input, ex.fromUnit, ex.toUnit, {
                  precision: 6,
                });
                return (
                  <div
                    key={i}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <div className="font-mono text-sm font-semibold text-blue-700 dark:text-blue-400">
                      {ex.input} {fromU?.symbol} = {computed.formatted}{" "}
                      {toU?.symbol}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {ex.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Related Converters */}
        {related.length > 0 && (
          <section
            aria-labelledby="related-converters-heading"
            className="mt-10"
          >
            <h2
              id="related-converters-heading"
              className="text-xl font-bold text-slate-900 dark:text-white"
            >
              Related Converters
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/${rel.slug}/`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-blue-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                        <ConverterIcon name={rel.icon} className="h-4 w-4" />
                      </span>
                      <h3 className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                        {rel.shortTitle}
                      </h3>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                      {rel.description}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                    Open <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="mx-auto max-w-5xl px-4 pb-6 sm:px-6 lg:px-8">
        <AdBanner placement="footerAbove" variant="horizontal" />
      </div>
    </>
  );
}
