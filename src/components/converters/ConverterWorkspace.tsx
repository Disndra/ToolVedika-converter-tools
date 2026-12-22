"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeftRight,
  BookOpen,
  Calculator,
  Check,
  Copy,
  Info,
  RotateCcw,
  Star,
} from "lucide-react";
import type { ConverterDefinition } from "@/lib/converters/types";
import { UNITS } from "@/lib/converters/units";
import { convertValue } from "@/lib/converters/engine";
import { ConversionTable } from "./ConversionTable";
import {
  getFavoriteConverters,
  recordRecentConverter,
  toggleFavoriteConverter,
} from "@/lib/storage/preferences";
import { trackEvent } from "@/lib/analytics";

interface ConverterWorkspaceProps {
  converter: ConverterDefinition;
}

const PRECISION_OPTIONS = [0, 2, 4, 6, 8, 10, 12];

export function ConverterWorkspace({ converter }: ConverterWorkspaceProps) {
  const [inputValue, setInputValue] = useState<string>("1");
  const [fromUnitId, setFromUnitId] = useState<string>(converter.defaultFrom);
  const [toUnitId, setToUnitId] = useState<string>(converter.defaultTo);
  const [precision, setPrecision] = useState<number>(6);
  const [copied, setCopied] = useState<boolean>(false);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [showIndianFormat, setShowIndianFormat] = useState<boolean>(
    converter.category === "area-land"
  );
  const [customFactors, setCustomFactors] = useState<Record<string, number>>(
    {}
  );

  useEffect(() => {
    recordRecentConverter(converter.slug);
    const favs = getFavoriteConverters();
    setIsFavorite(favs.includes(converter.slug));
  }, [converter.slug]);

  const availableUnits = useMemo(
    () =>
      converter.unitIds
        .map((id) => UNITS[id])
        .filter((u): u is NonNullable<typeof u> => Boolean(u)),
    [converter.unitIds]
  );

  const fromUnit = UNITS[fromUnitId];
  const toUnit = UNITS[toUnitId];

  const result = useMemo(
    () =>
      convertValue(inputValue, fromUnitId, toUnitId, {
        precision,
        customFactors,
      }),
    [inputValue, fromUnitId, toUnitId, precision, customFactors]
  );

  const configurableUnits = useMemo(() => {
    const list = [];
    if (fromUnit?.configurablePresets?.length) list.push(fromUnit);
    if (
      toUnit?.configurablePresets?.length &&
      toUnit.id !== fromUnit?.id
    ) {
      list.push(toUnit);
    }
    return list;
  }, [fromUnit, toUnit]);

  const handleSwap = () => {
    setFromUnitId(toUnitId);
    setToUnitId(fromUnitId);
    trackEvent("converter_swapped", {
      converter_slug: converter.slug,
      from_unit: toUnitId,
      to_unit: fromUnitId,
    });
  };

  const handleReset = () => {
    setInputValue("1");
    setFromUnitId(converter.defaultFrom);
    setToUnitId(converter.defaultTo);
    setPrecision(6);
    setCustomFactors({});
  };

  const handleCopy = async () => {
    if (!result.ok || !toUnit) return;
    const text = `${result.formatted} ${toUnit.symbol}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      trackEvent("converter_result_copied", {
        converter_slug: converter.slug,
        from_unit: fromUnitId,
        to_unit: toUnitId,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleToggleFavorite = () => {
    const updated = toggleFavoriteConverter(converter.slug);
    setIsFavorite(updated.includes(converter.slug));
  };

  const handlePresetChange = (unitId: string, factor: number) => {
    setCustomFactors((prev) => ({ ...prev, [unitId]: factor }));
  };

  return (
    <div className="space-y-6">
      {/* Main Converter Card */}
      <section
        aria-label="Unit converter calculator"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
              <Calculator className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Interactive Converter
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor="precision-select"
              className="text-xs font-medium text-slate-500 dark:text-slate-400"
            >
              Precision:
            </label>
            <select
              id="precision-select"
              value={precision}
              onChange={(e) => setPrecision(Number(e.target.value))}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {PRECISION_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p} decimals
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleToggleFavorite}
              aria-pressed={isFavorite}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                isFavorite
                  ? "border-amber-200 bg-amber-50 text-amber-600 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              <Star
                className="h-3.5 w-3.5"
                fill={isFavorite ? "currentColor" : "none"}
                aria-hidden="true"
              />
              <span>{isFavorite ? "Saved" : "Save"}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Input & Unit Selectors */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-end">
          {/* From Column */}
          <div className="space-y-2.5">
            <label
              htmlFor="converter-input"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              From Value
            </label>
            <input
              id="converter-input"
              type="text"
              inputMode="decimal"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                trackEvent("converter_used", {
                  converter_slug: converter.slug,
                  from_unit: fromUnitId,
                  to_unit: toUnitId,
                });
              }}
              placeholder="Enter value (e.g., 10, 2.5, 1e3)"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-lg font-semibold text-slate-900 shadow-xs transition-colors focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-blue-400"
            />
            <label htmlFor="from-unit-select" className="sr-only">
              Source unit
            </label>
            <select
              id="from-unit-select"
              value={fromUnitId}
              onChange={(e) => setFromUnitId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {availableUnits.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.symbol})
                </option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center lg:pb-1">
            <button
              type="button"
              onClick={handleSwap}
              aria-label="Swap source and destination units"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-all hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:bg-blue-950/60"
            >
              <ArrowLeftRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* To Column */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Converted Result
              </span>
              <button
                type="button"
                onClick={handleCopy}
                disabled={!result.ok}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700 disabled:opacity-40 dark:text-blue-400"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Result</span>
                  </>
                )}
              </button>
            </div>

            <div
              role="status"
              aria-live="polite"
              className={`flex min-h-[54px] items-center justify-between rounded-xl border px-4 py-3 font-mono text-lg font-bold ${
                result.ok
                  ? "border-emerald-200 bg-emerald-50/60 text-slate-900 dark:border-emerald-900/70 dark:bg-emerald-950/30 dark:text-white"
                  : "border-rose-200 bg-rose-50/70 text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-300"
              }`}
            >
              {result.ok ? (
                <span className="break-all">
                  {result.formatted}{" "}
                  <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    {toUnit?.symbol}
                  </span>
                </span>
              ) : (
                <span className="font-sans text-sm font-medium">
                  {result.error}
                </span>
              )}
            </div>

            <label htmlFor="to-unit-select" className="sr-only">
              Destination unit
            </label>
            <select
              id="to-unit-select"
              value={toUnitId}
              onChange={(e) => setToUnitId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {availableUnits.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Indian Numbering Format Option & Quick Presets */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Quick values:
            </span>
            {["1", "10", "50", "100", "1000"].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setInputValue(val)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {val}
              </button>
            ))}
          </div>

          {result.ok && result.formattedIndian && result.formattedIndian !== result.formatted && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowIndianFormat((prev) => !prev)}
                className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                {showIndianFormat ? "Hide" : "Show"} Indian format
              </button>
              {showIndianFormat && (
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {result.formattedIndian} {toUnit?.symbol}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Configurable Regional Indian Land Unit Presets */}
        {configurableUnits.length > 0 && (
          <div className="mt-4 rounded-xl border border-blue-200/80 bg-blue-50/60 p-4 dark:border-blue-900/70 dark:bg-blue-950/30">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">
              <Info className="h-4 w-4" aria-hidden="true" />
              <span>Regional Land Measurement Definition</span>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {configurableUnits.map((unit) => {
                const currentFactor =
                  customFactors[unit.id] ?? unit.toBaseFactor;
                return (
                  <div key={unit.id}>
                    <label
                      htmlFor={`preset-${unit.id}`}
                      className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                    >
                      {unit.name} Standard
                    </label>
                    <select
                      id={`preset-${unit.id}`}
                      value={currentFactor}
                      onChange={(e) =>
                        handlePresetChange(unit.id, Number(e.target.value))
                      }
                      className="mt-1 w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none dark:border-blue-800 dark:bg-slate-900 dark:text-slate-100"
                    >
                      {unit.configurablePresets?.map((preset) => (
                        <option key={preset.id} value={preset.toBaseFactor}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Formula & Step-by-Step Calculation */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Conversion Formula
          </h2>
          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-sm font-semibold text-blue-700 dark:border-slate-800 dark:bg-slate-950 dark:text-blue-400">
            {result.ok && result.formulaText
              ? result.formulaText
              : converter.formulaSummary}
          </div>
          <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
            General formula: {converter.formulaSummary}
          </p>
          {(fromUnit?.standardNote || toUnit?.standardNote) && (
            <div className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {fromUnit?.standardNote && (
                <p>
                  <strong>{fromUnit.name}:</strong> {fromUnit.standardNote}
                </p>
              )}
              {toUnit?.standardNote && toUnit.id !== fromUnit?.id && (
                <p>
                  <strong>{toUnit.name}:</strong> {toUnit.standardNote}
                </p>
              )}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Step-by-Step Calculation
          </h2>
          {result.ok && result.steps.length > 0 ? (
            <ol className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {result.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600 dark:bg-blue-950/70 dark:text-blue-400">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              Enter a valid number above to view the step-by-step calculation.
            </p>
          )}
        </section>
      </div>

      {/* Reference Table Generator */}
      <ConversionTable
        fromUnitId={fromUnitId}
        toUnitId={toUnitId}
        defaultStart={converter.tableDefaults.start}
        defaultEnd={converter.tableDefaults.end}
        defaultStep={converter.tableDefaults.step}
        precision={Math.min(precision, 6)}
        customFactors={customFactors}
        converterSlug={converter.slug}
      />

      {/* Authoritative References */}
      <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
          <BookOpen className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>Authoritative Reference Standards</span>
        </div>
        <ul className="mt-2.5 space-y-1 text-xs text-slate-600 dark:text-slate-400">
          {converter.references.map((ref) => (
            <li key={ref.name}>
              <strong>{ref.name}:</strong> {ref.detail}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
