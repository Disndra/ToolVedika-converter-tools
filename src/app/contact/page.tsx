import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact ToolVedika Converter Tools to suggest a new unit converter or report a measurement issue.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        Contact Us
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        Have a suggestion for a new unit converter, regional land preset, or
        noticed a display issue? We welcome your feedback.
      </p>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Support Email
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Reach our team at{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
