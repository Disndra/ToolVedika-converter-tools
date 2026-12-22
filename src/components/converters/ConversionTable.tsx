"use client";

import React, { useMemo, useState } from "react";
import { Check, Copy, Download, Table } from "lucide-react";
import {
  generateConversionTable,
  tableToCsv,
} from "@/lib/converters/engine";
import { UNITS } from "@/lib/converters/units";

interface ConversionTableProps {
  fromUnitId: string;
  toUnitId: string;
  defaultStart: number;
  defaultEnd: number;
  defaultStep: number;
  precision: number;
  customFactors?: Record<string, number>;
  converterSlug: string;
}

export function ConversionTable({
  fromUnitId,
  toUnitId,
  defaultStart,
  defaultEnd,
  defaultStep,
  precision,
  customFactors,
  converterSlug,
}: ConversionTableProps) {
  const [startStr, setStartStr] = useState(String(defaultStart));
  const [endStr, setEndStr] = useState(String(defaultEnd));
  const [stepStr, setStepStr] = useState(String(defaultStep));
  const [copied, setCopied] = useState(false);

  const fromUnit = UNITS[fromUnitId];
  const toUnit = UNITS[toUnitId];

  const tableResult = useMemo(() => {
    const start = Number(startStr);
    const end = Number(endStr);
    const step = Number(stepStr);
    return generateConversionTable(start, end, step, fromUnitId, toUnitId, {
      precision,
      customFactors,
    });
  }, [startStr, endStr, stepStr, fromUnitId, toUnitId, precision, customFactors]);

  const handleCopyTable = async () => {
    if (!tableResult.ok || !fromUnit || !toUnit) return;
    const header = `${fromUnit.name} (${fromUnit.symbol})\t${toUnit.name} (${toUnit.symbol})`;
    const lines = tableResult.rows.map(
      (r) => `${r.inputFormatted}\t${r.outputFormatted}`
    );
    try {
      await navigator.clipboard.writeText([header, ...lines].join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleDownloadCsv = () => {
    if (!tableResult.ok || !fromUnit || !toUnit) return;
    const csv = tableToCsv(
      tableResult.rows,
      `${fromUnit.name} (${fromUnit.symbol})`,
      `${toUnit.name} (${toUnit.symbol})`
    );
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${converterSlug}-table.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!fromUnit || !toUnit) return null;

  return (
    <section
      aria-labelledby="reference-table-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
            <Table className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="reference-table-heading"
              className="text-lg font-bold text-slate-900 dark:text-white"
            >
              {fromUnit.name} to {toUnit.name} Reference Table
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Customize start, end, and increment values (up to 500 rows)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyTable}
            disabled={!tableResult.ok || tableResult.rows.length === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Table</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadCsv}
            disabled={!tableResult.ok || tableResult.rows.length === 0}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-50 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CSV</span>
          </button>
        </div>
      </div>

      {/* Table Range Controls */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label
            htmlFor="table-start"
            className="block text-xs font-medium text-slate-600 dark:text-slate-400"
          >
            Start Value ({fromUnit.symbol})
          </label>
          <input
            id="table-start"
            type="number"
            step="any"
            value={startStr}
            onChange={(e) => setStartStr(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
        <div>
          <label
            htmlFor="table-end"
            className="block text-xs font-medium text-slate-600 dark:text-slate-400"
          >
            End Value ({fromUnit.symbol})
          </label>
          <input
            id="table-end"
            type="number"
            step="any"
            value={endStr}
            onChange={(e) => setEndStr(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
        <div>
          <label
            htmlFor="table-step"
            className="block text-xs font-medium text-slate-600 dark:text-slate-400"
          >
            Increment (Step)
          </label>
          <input
            id="table-step"
            type="number"
            step="any"
            min="0.0001"
            value={stepStr}
            onChange={(e) => setStepStr(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
      </div>

      {!tableResult.ok ? (
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
          {tableResult.error}
        </p>
      ) : (
        <div className="mt-4 max-h-80 overflow-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">
                  {fromUnit.name} ({fromUnit.symbol})
                </th>
                <th className="px-4 py-3">
                  {toUnit.name} ({toUnit.symbol})
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {tableResult.rows.map((row) => (
                <tr
                  key={row.input}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50"
                >
                  <td className="px-4 py-2.5 font-mono text-slate-800 dark:text-slate-200">
                    {row.inputFormatted} {fromUnit.symbol}
                  </td>
                  <td className="px-4 py-2.5 font-mono font-medium text-blue-600 dark:text-blue-400">
                    {row.outputFormatted} {toUnit.symbol}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
