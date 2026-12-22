import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import { CONVERTER_CATEGORIES } from "@/lib/converters/units";
import { getPopularConverters } from "@/lib/converters/registry";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const popular = getPopularConverters().slice(0, 6);

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Logo size={34} />
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Free, accurate, browser-based unit converters built on NIST, BIPM,
              and IEC measurement standards—no sign-up or installation required.
            </p>
            <p className="text-sm font-medium text-slate-900 dark:text-slate-200">
              {siteConfig.footerTagline}
            </p>
          </div>

          {/* Popular Converters */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Popular Converters
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {popular.map((tool) => (
                <li key={tool.id}>
                  <Link
                    href={`/${tool.slug}/`}
                    className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories & ToolVedika Platforms */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              ToolVedika Platforms
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.ecosystem.map((platform) => (
                <li key={platform.href}>
                  <a
                    href={platform.href}
                    aria-current={platform.current ? "page" : undefined}
                    className={`transition-colors ${
                      platform.current
                        ? "font-semibold text-blue-600 dark:text-blue-400"
                        : "text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                    }`}
                  >
                    {platform.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories & Legal */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Categories &amp; Legal
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {CONVERTER_CATEGORIES.slice(0, 4).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/#${cat.id}`}
                    className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              {siteConfig.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-sm text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
