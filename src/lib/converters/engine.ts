import { UNITS } from "./units";
import type { ConversionResult, UnitDefinition } from "./types";

export interface ConvertOptions {
  precision?: number;
  /** Optional custom toBaseFactor overrides (e.g. regional Indian land units) */
  customFactors?: Record<string, number>;
}

/**
 * Formats a finite number cleanly without unnecessary trailing zeros.
 * Uses scientific notation for extreme magnitudes (< 1e-9 or >= 1e15).
 */
export function formatNumber(value: number, precision = 6): string {
  if (!Number.isFinite(value)) return "—";
  if (Object.is(value, -0) || value === 0) return "0";

  const clampedPrecision = Math.max(0, Math.min(12, Math.floor(precision)));
  const abs = Math.abs(value);

  if (abs < 1e-9 || abs >= 1e15) {
    return value.toExponential(Math.min(clampedPrecision, 8));
  }

  const factor = 10 ** clampedPrecision;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;

  if (Object.is(rounded, -0) || rounded === 0) return "0";

  const formatted = rounded.toLocaleString("en-US", {
    maximumFractionDigits: clampedPrecision,
    useGrouping: true,
  });
  return formatted;
}

/**
 * Formats a number using the Indian numbering system (lakhs, crores).
 */
export function formatIndianNumber(value: number, precision = 6): string {
  if (!Number.isFinite(value)) return "—";
  if (Object.is(value, -0) || value === 0) return "0";
  const abs = Math.abs(value);
  if (abs < 1e-9 || abs >= 1e15) {
    return formatNumber(value, precision);
  }
  const clampedPrecision = Math.max(0, Math.min(12, Math.floor(precision)));
  return value.toLocaleString("en-IN", {
    maximumFractionDigits: clampedPrecision,
    useGrouping: true,
  });
}

function getEffectiveFactor(
  unit: UnitDefinition,
  customFactors?: Record<string, number>
): number | undefined {
  if (customFactors && typeof customFactors[unit.id] === "number") {
    const f = customFactors[unit.id];
    if (Number.isFinite(f) && f > 0) return f;
  }
  return unit.toBaseFactor;
}

/**
 * Converts a numeric value from `fromUnitId` to `toUnitId`.
 * Performs full-precision intermediate math before formatting.
 */
export function convertValue(
  rawInput: number | string,
  fromUnitId: string,
  toUnitId: string,
  options: ConvertOptions = {}
): ConversionResult {
  const precision = options.precision ?? 6;
  const fromUnit = UNITS[fromUnitId];
  const toUnit = UNITS[toUnitId];

  if (!fromUnit || !toUnit) {
    return {
      ok: false,
      value: null,
      formatted: "—",
      formulaText: "",
      steps: [],
      error: "Unsupported unit selected.",
    };
  }

  const trimmed =
    typeof rawInput === "string" ? rawInput.trim() : String(rawInput);
  if (trimmed === "") {
    return {
      ok: false,
      value: null,
      formatted: "—",
      formulaText: "",
      steps: [],
      error: "Enter a numeric value to convert.",
    };
  }

  const num = typeof rawInput === "number" ? rawInput : Number(trimmed);
  if (!Number.isFinite(num)) {
    return {
      ok: false,
      value: null,
      formatted: "—",
      formulaText: "",
      steps: [],
      error: "Please enter a valid finite number.",
    };
  }

  if (typeof fromUnit.minValue === "number" && num < fromUnit.minValue) {
    return {
      ok: false,
      value: null,
      formatted: "—",
      formulaText: "",
      steps: [],
      error: `Value cannot be below ${fromUnit.minValue} ${fromUnit.symbol} (absolute zero).`,
    };
  }

  if (fromUnit.disallowZero && num === 0) {
    return {
      ok: false,
      value: null,
      formatted: "—",
      formulaText: "",
      steps: [],
      error: `Value cannot be zero for ${fromUnit.name} (division by zero).`,
    };
  }

  if (fromUnit.disallowNegative && num < 0) {
    return {
      ok: false,
      value: null,
      formatted: "—",
      formulaText: "",
      steps: [],
      error: `Value cannot be negative for ${fromUnit.name}.`,
    };
  }

  // Same-unit fast path
  if (fromUnit.id === toUnit.id) {
    return {
      ok: true,
      value: num,
      formatted: formatNumber(num, precision),
      formattedIndian: formatIndianNumber(num, precision),
      formulaText: `1 ${fromUnit.symbol} = 1 ${toUnit.symbol}`,
      steps: [
        `Source and target units are both ${fromUnit.name} (${fromUnit.symbol}).`,
        `Result = ${formatNumber(num, precision)} ${toUnit.symbol}.`,
      ],
    };
  }

  // Non-linear / formula-based units (temperature, fuel economy)
  if (
    fromUnit.toBase &&
    fromUnit.fromBase &&
    toUnit.toBase &&
    toUnit.fromBase
  ) {
    const baseVal = fromUnit.toBase(num);
    if (!Number.isFinite(baseVal)) {
      return {
        ok: false,
        value: null,
        formatted: "—",
        formulaText: "",
        steps: [],
        error: "Conversion resulted in a non-finite intermediate value.",
      };
    }

    const resultVal = toUnit.fromBase(baseVal);
    if (!Number.isFinite(resultVal)) {
      return {
        ok: false,
        value: null,
        formatted: "—",
        formulaText: "",
        steps: [],
        error: "Conversion resulted in a non-finite output.",
      };
    }

    const { formulaText, steps } = buildNonLinearExplanation(
      num,
      resultVal,
      fromUnit,
      toUnit,
      precision
    );

    return {
      ok: true,
      value: resultVal,
      formatted: formatNumber(resultVal, precision),
      formattedIndian: formatIndianNumber(resultVal, precision),
      formulaText,
      steps,
    };
  }

  // Linear factor-based units
  const fromFactor = getEffectiveFactor(fromUnit, options.customFactors);
  const toFactor = getEffectiveFactor(toUnit, options.customFactors);

  if (!fromFactor || !toFactor) {
    return {
      ok: false,
      value: null,
      formatted: "—",
      formulaText: "",
      steps: [],
      error: "Conversion factor unavailable for the selected units.",
    };
  }

  const baseValue = num * fromFactor;
  const resultVal = baseValue / toFactor;

  if (!Number.isFinite(resultVal)) {
    return {
      ok: false,
      value: null,
      formatted: "—",
      formulaText: "",
      steps: [],
      error: "Value is too large to represent accurately.",
    };
  }

  const directRatio = fromFactor / toFactor;
  const ratioStr = formatNumber(directRatio, 8);

  return {
    ok: true,
    value: resultVal,
    formatted: formatNumber(resultVal, precision),
    formattedIndian: formatIndianNumber(resultVal, precision),
    formulaText: `1 ${fromUnit.symbol} = ${ratioStr} ${toUnit.symbol}`,
    steps: [
      `Multiply ${formatNumber(num, precision)} ${fromUnit.symbol} by the conversion factor ${ratioStr}.`,
      `${formatNumber(num, precision)} × ${ratioStr} = ${formatNumber(resultVal, precision)} ${toUnit.symbol}.`,
    ],
  };
}

function buildNonLinearExplanation(
  input: number,
  output: number,
  fromUnit: UnitDefinition,
  toUnit: UnitDefinition,
  precision: number
): { formulaText: string; steps: string[] } {
  const f = fromUnit.id;
  const t = toUnit.id;
  const inStr = formatNumber(input, precision);
  const outStr = formatNumber(output, precision);

  if (f === "C" && t === "F") {
    return {
      formulaText: "°F = (°C × 9/5) + 32",
      steps: [
        `Multiply ${inStr} °C by 9/5 (1.8): ${formatNumber(input * 1.8, precision)}`,
        `Add 32: ${formatNumber(input * 1.8, precision)} + 32 = ${outStr} °F`,
      ],
    };
  }
  if (f === "F" && t === "C") {
    return {
      formulaText: "°C = (°F − 32) × 5/9",
      steps: [
        `Subtract 32 from ${inStr} °F: ${formatNumber(input - 32, precision)}`,
        `Multiply by 5/9: ${formatNumber(input - 32, precision)} × (5/9) = ${outStr} °C`,
      ],
    };
  }
  if (f === "C" && t === "K") {
    return {
      formulaText: "K = °C + 273.15",
      steps: [`Add 273.15 to ${inStr} °C: ${inStr} + 273.15 = ${outStr} K`],
    };
  }
  if (f === "K" && t === "C") {
    return {
      formulaText: "°C = K − 273.15",
      steps: [`Subtract 273.15 from ${inStr} K: ${inStr} − 273.15 = ${outStr} °C`],
    };
  }
  if (f === "F" && t === "K") {
    return {
      formulaText: "K = (°F − 32) × 5/9 + 273.15",
      steps: [
        `Convert ${inStr} °F to Celsius: (${inStr} − 32) × 5/9 = ${formatNumber(((input - 32) * 5) / 9, precision)} °C`,
        `Add 273.15 to get Kelvin: ${outStr} K`,
      ],
    };
  }
  if (f === "K" && t === "F") {
    return {
      formulaText: "°F = (K − 273.15) × 9/5 + 32",
      steps: [
        `Subtract 273.15: ${formatNumber(input - 273.15, precision)} °C`,
        `Multiply by 9/5 and add 32: ${outStr} °F`,
      ],
    };
  }
  if (f === "l_100km" || t === "l_100km") {
    return {
      formulaText: "L/100km = 100 ÷ (km/L)",
      steps: [
        `Convert ${inStr} ${fromUnit.symbol} to base km/L`,
        `Apply reciprocal relationship to obtain ${outStr} ${toUnit.symbol}`,
      ],
    };
  }

  return {
    formulaText: `${fromUnit.symbol} → ${toUnit.symbol}`,
    steps: [
      `Convert ${inStr} ${fromUnit.symbol} through the standard base unit to ${outStr} ${toUnit.symbol}.`,
    ],
  };
}

export interface TableRow {
  input: number;
  inputFormatted: string;
  output: number;
  outputFormatted: string;
}

export interface TableGenerationResult {
  ok: boolean;
  rows: TableRow[];
  error?: string;
}

const MAX_TABLE_ROWS = 500;

export function generateConversionTable(
  start: number,
  end: number,
  step: number,
  fromUnitId: string,
  toUnitId: string,
  options: ConvertOptions = {}
): TableGenerationResult {
  const precision = options.precision ?? 4;
  if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(step)) {
    return { ok: false, rows: [], error: "Start, end, and step must be valid numbers." };
  }
  if (step <= 0) {
    return { ok: false, rows: [], error: "Increment (step) must be greater than 0." };
  }
  if (end < start) {
    return { ok: false, rows: [], error: "End value must be greater than or equal to start value." };
  }

  const estimatedRows = Math.floor((end - start) / step) + 1;
  if (estimatedRows > MAX_TABLE_ROWS) {
    return {
      ok: false,
      rows: [],
      error: `Table size (${estimatedRows} rows) exceeds the maximum limit of ${MAX_TABLE_ROWS} rows. Increase the step or narrow the range.`,
    };
  }

  const rows: TableRow[] = [];
  for (let i = 0; i < estimatedRows; i++) {
    const val = Number((start + i * step).toPrecision(12));
    const res = convertValue(val, fromUnitId, toUnitId, {
      ...options,
      precision,
    });
    if (res.ok && res.value !== null) {
      rows.push({
        input: val,
        inputFormatted: formatNumber(val, precision),
        output: res.value,
        outputFormatted: res.formatted,
      });
    }
  }

  return { ok: true, rows };
}

export function tableToCsv(
  rows: TableRow[],
  fromLabel: string,
  toLabel: string
): string {
  const header = `"${fromLabel.replace(/"/g, '""')}","${toLabel.replace(/"/g, '""')}"`;
  const lines = rows.map((r) => `"${r.input}","${r.output}"`);
  return [header, ...lines].join("\n");
}
