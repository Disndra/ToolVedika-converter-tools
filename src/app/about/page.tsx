import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: "About ToolVedika Converter Tools",
  description:
    "Learn about ToolVedika Converter Tools—60 free, accurate, client-side unit converters built on NIST, BIPM, and IEC standards.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        About ToolVedika Converter Tools
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        {siteConfig.siteName} is part of the ToolVedika utility suite, built to
        deliver fast, dependable, and privacy-respecting unit conversions
        directly in your browser.
      </p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Measurement Standards &amp; Accuracy
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Every converter uses internationally recognized factors from NIST
            Special Publication 811, the BIPM SI Brochure, and IEC 80000-13. We
            clearly separate decimal SI storage units (KB, MB, GB, TB) from
            binary IEC units (KiB, MiB, GiB, TiB), distinguish US Customary from
            UK Imperial volumes, and provide configurable regional presets for
            Indian land measurements such as Cent, Guntha, and Ankanam.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Client-Side Privacy
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            All unit calculations, reference table generation, and CSV exports
            run locally on your device. ToolVedika never transmits or stores the
            numbers you convert.
          </p>
        </section>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Explore All 60 Converters
          </Link>
        </div>
      </div>
    </div>
  );
}
