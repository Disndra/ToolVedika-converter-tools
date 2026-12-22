import React from "react";
import {
  CheckCircle2,
  Cpu,
  Gauge,
  Globe,
  Shield,
  Sparkles,
} from "lucide-react";

const reasons = [
  {
    icon: Sparkles,
    title: "Authoritative NIST & BIPM Factors",
    description:
      "Every conversion uses internationally recognized constants—exact inches (2.54 cm), pounds (0.45359237 kg), US/UK gallons, and IEC binary prefixes.",
  },
  {
    icon: Cpu,
    title: "100% Client-Side Privacy",
    description:
      "All calculations run directly in your browser. We never send, log, or store any numbers you enter.",
  },
  {
    icon: Globe,
    title: "Regional Indian Land Units",
    description:
      "Convert Cent, Guntha, and Ankanam with configurable regional presets and optional Indian numbering (lakhs and crores).",
  },
  {
    icon: CheckCircle2,
    title: "Formulas & Step-by-Step Math",
    description:
      "Understand every conversion with clear formulas, intermediate steps, and customizable reference tables with CSV export.",
  },
  {
    icon: Gauge,
    title: "Instant Static Performance",
    description:
      "Pre-rendered static pages ensure near-instant loading across desktop, tablet, and mobile devices.",
  },
  {
    icon: Shield,
    title: "Zero Registration Required",
    description:
      "Free access to all 60 unit converters without accounts, paywalls, or unnecessary permissions.",
  },
];

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="why-choose-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
        >
          Why Use ToolVedika Unit Converters?
        </h2>
        <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-400">
          Built for engineers, students, homeowners, and everyday calculations
          where precision and clarity matter.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
