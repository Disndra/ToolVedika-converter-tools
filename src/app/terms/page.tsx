import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions for using ToolVedika Converter Tools.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        Terms &amp; Conditions
      </h1>
      <div className="mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <p>
          ToolVedika Converter Tools provides free online unit conversion
          utilities for informational, educational, and everyday use.
        </p>
        <p>
          While every conversion factor is verified against NIST, BIPM, and IEC
          standards, users performing safety-critical engineering, medical,
          legal, or official land-survey calculations should independently verify
          results against applicable local regulations.
        </p>
      </div>
    </div>
  );
}
