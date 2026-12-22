export type ConverterCategoryId =
  | "length-distance"
  | "weight-mass"
  | "temperature"
  | "area-land"
  | "volume-capacity"
  | "time-speed"
  | "digital-engineering";

export interface ConverterCategoryMeta {
  id: ConverterCategoryId;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}

export interface UnitDefinition {
  id: string;
  name: string;
  symbol: string;
  category: ConverterCategoryId;
  /** Factor to convert 1 unit -> base unit (for linear units). */
  toBaseFactor?: number;
  /** Custom conversion to base unit (for temperature, fuel economy, etc.) */
  toBase?: (value: number) => number;
  /** Custom conversion from base unit */
  fromBase?: (baseValue: number) => number;
  /** Minimum valid value in this unit (e.g. absolute zero for temperature) */
  minValue?: number;
  /** Whether zero or negative values are invalid (e.g. fuel economy reciprocal) */
  disallowZero?: boolean;
  disallowNegative?: boolean;
  /** Regional note or standard clarification (e.g. US vs UK, Indian land unit) */
  standardNote?: string;
  /** For configurable regional units (e.g., Guntha, Ankanam, Cent) */
  configurablePresets?: Array<{
    id: string;
    label: string;
    toBaseFactor: number;
    note: string;
  }>;
}

export interface ConverterFAQ {
  question: string;
  answer: string;
}

export interface ConverterExample {
  input: number;
  fromUnit: string;
  toUnit: string;
  explanation: string;
}

export interface ConverterDefinition {
  id: string;
  slug: string;
  name: string;
  shortTitle: string;
  category: ConverterCategoryId;
  icon: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  isPopular?: boolean;
  /** Unit IDs supported on this converter page */
  unitIds: string[];
  defaultFrom: string;
  defaultTo: string;
  /** Human-readable formula summary */
  formulaSummary: string;
  /** Detailed how-to-use steps */
  howToUse: string[];
  /** Practical examples */
  examples: ConverterExample[];
  /** Related converter slugs */
  relatedSlugs: string[];
  /** Page-specific FAQs */
  faqs: ConverterFAQ[];
  /** Authoritative reference sources */
  references: Array<{ name: string; detail: string }>;
  /** Default table range configuration */
  tableDefaults: {
    start: number;
    end: number;
    step: number;
  };
}

export interface ConversionResult {
  ok: boolean;
  value: number | null;
  formatted: string;
  formattedIndian?: string;
  formulaText: string;
  steps: string[];
  error?: string;
}
