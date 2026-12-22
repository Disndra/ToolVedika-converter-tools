import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for ToolVedika Converter Tools (convert.toolvedika.com).",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        Privacy Policy
      </h1>
      <div className="mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <p>
          ToolVedika Converter Tools operates on a privacy-first, client-side
          architecture. All unit conversions and reference table exports happen
          exclusively within your web browser.
        </p>
        <p>
          We do not collect, log, or transmit any numeric values you enter into
          our converters. Preferences such as theme selection (light/dark),
          recently used converters, and saved favorites are stored locally in
          your browser&apos;s <code>localStorage</code> and never leave your
          device.
        </p>
        <p>
          We use Google Tag Manager / Google Analytics for aggregate usage
          metrics (such as page views and tool selection) and Google AdSense to
          keep the platform free. Third-party vendors may use cookies in
          accordance with their respective privacy policies.
        </p>
      </div>
    </div>
  );
}
