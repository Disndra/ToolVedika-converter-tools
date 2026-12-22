import type { ConverterDefinition } from "./types";

const VOLUME_UNITS = [
  "L",
  "mL",
  "m3",
  "gal_us",
  "gal_uk",
  "qt_us",
  "floz_us",
  "floz_uk",
  "cup_us",
  "cup_metric",
  "cup_uk",
  "tbsp_us",
  "tbsp_metric",
  "tbsp_uk",
  "tsp_us",
  "tsp_metric",
  "tsp_uk",
];
const TIME_UNITS = ["s", "min", "h", "d", "wk", "yr", "ms"];
const SPEED_UNITS = ["kmh", "mph", "mps", "fps", "knot"];
const STORAGE_UNITS = ["B", "KB", "MB", "GB", "TB", "PB", "KiB", "MiB", "GiB", "TiB", "bit"];
const DATA_RATE_UNITS = ["bps", "kbps", "Mbps", "Gbps", "Bps", "KBps", "MBps", "GBps", "MiBps"];
const PRESSURE_UNITS = ["Pa", "kPa", "MPa", "bar", "mbar", "psi", "atm", "torr"];
const ENERGY_UNITS = ["J", "kJ", "MJ", "cal", "kcal", "Wh", "kWh", "btu", "eV"];
const POWER_UNITS = ["W", "kW", "MW", "hp_mech", "hp_metric", "btu_h"];
const ANGLE_UNITS = ["deg", "rad", "grad", "arcmin", "arcsec", "rev"];
const FUEL_UNITS = ["mpg_us", "mpg_uk", "km_l", "l_100km"];

const NIST_REF = {
  name: "NIST Special Publication 811",
  detail: "Guide for the Use of the International System of Units (SI)",
};
const BIPM_REF = {
  name: "BIPM SI Brochure (9th Edition)",
  detail: "International Bureau of Weights and Measures",
};
const IEC_REF = {
  name: "IEC 80000-13",
  detail: "Binary prefixes (KiB, MiB, GiB, TiB) vs Decimal SI prefixes (KB, MB, GB, TB)",
};

export const CONVERTERS_PART_2: ConverterDefinition[] = [
  // ==========================================
  // 35-42: VOLUME AND CAPACITY
  // ==========================================
  {
    id: "volume-converter",
    slug: "volume-converter",
    name: "Volume Converter",
    shortTitle: "Volume & Capacity",
    category: "volume-capacity",
    icon: "Beaker",
    description:
      "Convert liters, milliliters, cubic meters, US & UK Imperial gallons, fluid ounces, cups, tablespoons, and teaspoons.",
    seoTitle: "Volume Converter – Liters, mL, US/UK Gallons, Cups & Spoons",
    seoDescription:
      "Convert volume and cooking measurements across metric, US customary, and UK Imperial standards.",
    keywords: ["volume converter", "liquid converter", "liters to gallons", "cups to ml"],
    isPopular: true,
    unitIds: VOLUME_UNITS,
    defaultFrom: "L",
    defaultTo: "gal_us",
    formulaSummary: "All volume units convert through the liter (1 L = 0.001 m³).",
    howToUse: [
      "Enter the volume value.",
      "Choose US, UK Imperial, or Metric units clearly labeled in the dropdowns.",
    ],
    examples: [
      { input: 1, fromUnit: "gal_us", toUnit: "L", explanation: "1 US liquid gallon = 3.785412 liters." },
      { input: 1, fromUnit: "gal_uk", toUnit: "L", explanation: "1 UK Imperial gallon = 4.54609 liters." },
    ],
    relatedSlugs: ["gallon-to-liter", "liter-to-gallon", "liter-to-milliliter", "cup-to-milliliter"],
    faqs: [
      { question: "Why are US and UK gallons listed separately?", answer: "A US liquid gallon is 3.785411784 L, while a UK Imperial gallon is 4.54609 L (about 20% larger)." },
    ],
    references: [NIST_REF, BIPM_REF],
    tableDefaults: { start: 1, end: 25, step: 1 },
  },
  {
    id: "liter-to-milliliter",
    slug: "liter-to-milliliter",
    name: "Liter to Milliliter Converter",
    shortTitle: "L to mL",
    category: "volume-capacity",
    icon: "Beaker",
    description:
      "Convert liters (L) to milliliters (mL) using the exact SI metric factor 1 L = 1,000 mL.",
    seoTitle: "Liter to Milliliter Converter (L to mL) – Instant Metric",
    seoDescription:
      "Convert liters to milliliters (L to mL) instantly. 1 liter = 1,000 milliliters.",
    keywords: ["liter to milliliter", "l to ml", "liters to ml"],
    unitIds: VOLUME_UNITS,
    defaultFrom: "L",
    defaultTo: "mL",
    formulaSummary: "mL = L × 1,000",
    howToUse: [
      "Enter the volume in liters.",
      "Read the milliliter value immediately.",
    ],
    examples: [
      { input: 1.5, fromUnit: "L", toUnit: "mL", explanation: "A 1.5 L bottle equals 1,500 mL." },
    ],
    relatedSlugs: ["cubic-meter-to-liter", "gallon-to-liter", "cup-to-milliliter", "volume-converter"],
    faqs: [
      { question: "How many mL are in 1 liter?", answer: "1 liter equals exactly 1,000 milliliters (or 1,000 cm³)." },
    ],
    references: [BIPM_REF],
    tableDefaults: { start: 0.5, end: 10, step: 0.5 },
  },
  {
    id: "gallon-to-liter",
    slug: "gallon-to-liter",
    name: "Gallon to Liter Converter",
    shortTitle: "Gallons to Liters",
    category: "volume-capacity",
    icon: "Beaker",
    description:
      "Convert US liquid gallons or UK Imperial gallons to liters (L) accurately.",
    seoTitle: "Gallon to Liter Converter (US & UK Gallons to L)",
    seoDescription:
      "Convert gallons to liters instantly. Supports both US gallon (3.78541 L) and UK Imperial gallon (4.54609 L).",
    keywords: ["gallon to liter", "gallons to liters", "gal to l"],
    isPopular: true,
    unitIds: VOLUME_UNITS,
    defaultFrom: "gal_us",
    defaultTo: "L",
    formulaSummary: "1 US gal = 3.785411784 L | 1 UK gal = 4.54609 L",
    howToUse: [
      "Enter the number of gallons.",
      "Select US Gallon or Imperial Gallon (UK) as your source unit.",
    ],
    examples: [
      { input: 5, fromUnit: "gal_us", toUnit: "L", explanation: "5 US gallons equals 18.927059 liters." },
    ],
    relatedSlugs: ["liter-to-gallon", "liter-to-milliliter", "fuel-economy-converter", "volume-converter"],
    faqs: [
      { question: "How many liters is 1 US gallon?", answer: "1 US liquid gallon equals exactly 3.785411784 liters." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 25, step: 1 },
  },
  {
    id: "liter-to-gallon",
    slug: "liter-to-gallon",
    name: "Liter to Gallon Converter",
    shortTitle: "Liters to Gallons",
    category: "volume-capacity",
    icon: "Beaker",
    description:
      "Convert liters (L) to US gallons or UK Imperial gallons instantly.",
    seoTitle: "Liter to Gallon Converter (L to US & UK Gallons)",
    seoDescription:
      "Convert liters to US or UK gallons accurately. Includes reference table and CSV export.",
    keywords: ["liter to gallon", "liters to gallons", "l to gal"],
    unitIds: VOLUME_UNITS,
    defaultFrom: "L",
    defaultTo: "gal_us",
    formulaSummary: "US gal = L ÷ 3.785411784 | UK gal = L ÷ 4.54609",
    howToUse: [
      "Enter the volume in liters.",
      "Select US Gallon or Imperial Gallon (UK) as the destination unit.",
    ],
    examples: [
      { input: 20, fromUnit: "L", toUnit: "gal_us", explanation: "20 liters equals 5.283441 US gallons." },
    ],
    relatedSlugs: ["gallon-to-liter", "cubic-meter-to-liter", "volume-converter"],
    faqs: [
      { question: "How many US gallons is 10 liters?", answer: "10 liters equals approximately 2.64172 US gallons." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 50, step: 1 },
  },
  {
    id: "cubic-meter-to-liter",
    slug: "cubic-meter-to-liter",
    name: "Cubic Meter to Liter Converter",
    shortTitle: "m³ to Liters",
    category: "volume-capacity",
    icon: "Beaker",
    description:
      "Convert cubic meters (m³) to liters (L) using the exact SI relation 1 m³ = 1,000 L.",
    seoTitle: "Cubic Meter to Liter Converter (m³ to L) – Water & Tank Volume",
    seoDescription:
      "Convert cubic meters to liters (m³ to L) instantly. 1 m³ = 1,000 liters exactly.",
    keywords: ["cubic meter to liter", "m3 to l", "cbm to liters"],
    unitIds: VOLUME_UNITS,
    defaultFrom: "m3",
    defaultTo: "L",
    formulaSummary: "L = m³ × 1,000",
    howToUse: [
      "Enter the volume in cubic meters.",
      "Read the volume in liters immediately.",
    ],
    examples: [
      { input: 2.5, fromUnit: "m3", toUnit: "L", explanation: "A 2.5 m³ water tank holds 2,500 liters." },
    ],
    relatedSlugs: ["liter-to-milliliter", "liter-to-gallon", "volume-converter"],
    faqs: [
      { question: "How many liters are in 1 cubic meter?", answer: "1 cubic meter equals exactly 1,000 liters." },
    ],
    references: [BIPM_REF],
    tableDefaults: { start: 1, end: 25, step: 1 },
  },
  {
    id: "cup-to-milliliter",
    slug: "cup-to-milliliter",
    name: "Cup to Milliliter Converter",
    shortTitle: "Cups to mL",
    category: "volume-capacity",
    icon: "Beaker",
    description:
      "Convert US customary cups (236.59 mL), Metric cups (250 mL), and UK Imperial cups (284.13 mL) to milliliters.",
    seoTitle: "Cup to Milliliter Converter (US, Metric & UK Cups to mL)",
    seoDescription:
      "Convert cups to milliliters accurately. Clearly distinguishes US cup (236.59 mL), Metric cup (250 mL), and UK cup (284.13 mL).",
    keywords: ["cup to ml", "cups to milliliters", "1 cup in ml"],
    unitIds: VOLUME_UNITS,
    defaultFrom: "cup_us",
    defaultTo: "mL",
    formulaSummary: "1 US cup = 236.588 mL | 1 Metric cup = 250 mL | 1 UK cup = 284.131 mL",
    howToUse: [
      "Enter the number of cups.",
      "Choose US Customary, Metric (250 mL), or Imperial UK cup.",
    ],
    examples: [
      { input: 1, fromUnit: "cup_us", toUnit: "mL", explanation: "1 US cup = 236.588237 mL." },
      { input: 1, fromUnit: "cup_metric", toUnit: "mL", explanation: "1 Metric cup = 250 mL." },
    ],
    relatedSlugs: ["tablespoon-to-milliliter", "teaspoon-to-milliliter", "liter-to-milliliter", "volume-converter"],
    faqs: [
      { question: "Is 1 cup 240 mL or 250 mL?", answer: "A US customary cup is 236.59 mL (often rounded to 240 mL on nutrition labels), whereas a Metric cup used in Australia, Canada, and India is 250 mL." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 0.25, end: 5, step: 0.25 },
  },
  {
    id: "tablespoon-to-milliliter",
    slug: "tablespoon-to-milliliter",
    name: "Tablespoon to Milliliter Converter",
    shortTitle: "Tbsp to mL",
    category: "volume-capacity",
    icon: "Beaker",
    description:
      "Convert US tablespoons (14.79 mL), Metric tablespoons (15 mL), and UK tablespoons to milliliters.",
    seoTitle: "Tablespoon to Milliliter Converter (tbsp to mL)",
    seoDescription:
      "Convert tablespoons to milliliters for cooking and baking. Supports US (14.79 mL), Metric (15 mL), and UK definitions.",
    keywords: ["tablespoon to ml", "tbsp to ml", "1 tbsp in ml"],
    unitIds: VOLUME_UNITS,
    defaultFrom: "tbsp_us",
    defaultTo: "mL",
    formulaSummary: "1 US tbsp = 14.7868 mL | 1 Metric tbsp = 15 mL",
    howToUse: [
      "Enter the number of tablespoons.",
      "Select US, Metric, or UK tablespoon.",
    ],
    examples: [
      { input: 2, fromUnit: "tbsp_us", toUnit: "mL", explanation: "2 US tablespoons = 29.57353 mL (1 US fl oz)." },
    ],
    relatedSlugs: ["teaspoon-to-milliliter", "cup-to-milliliter", "volume-converter"],
    faqs: [
      { question: "How many mL in 1 tablespoon?", answer: "1 US tablespoon is 14.787 mL (approx. 15 mL), and 1 Metric tablespoon is exactly 15 mL." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 16, step: 1 },
  },
  {
    id: "teaspoon-to-milliliter",
    slug: "teaspoon-to-milliliter",
    name: "Teaspoon to Milliliter Converter",
    shortTitle: "Tsp to mL",
    category: "volume-capacity",
    icon: "Beaker",
    description:
      "Convert US teaspoons (4.93 mL), Metric teaspoons (5 mL), and UK teaspoons to milliliters.",
    seoTitle: "Teaspoon to Milliliter Converter (tsp to mL)",
    seoDescription:
      "Convert teaspoons to milliliters accurately for medicine dosing and recipes. Supports US (4.93 mL) and Metric (5 mL).",
    keywords: ["teaspoon to ml", "tsp to ml", "1 tsp in ml"],
    unitIds: VOLUME_UNITS,
    defaultFrom: "tsp_us",
    defaultTo: "mL",
    formulaSummary: "1 US tsp = 4.9289 mL | 1 Metric tsp = 5 mL",
    howToUse: [
      "Enter the number of teaspoons.",
      "Choose US or Metric teaspoon as needed.",
    ],
    examples: [
      { input: 3, fromUnit: "tsp_metric", toUnit: "mL", explanation: "3 metric teaspoons = 15 mL (1 metric tablespoon)." },
    ],
    relatedSlugs: ["tablespoon-to-milliliter", "cup-to-milliliter", "volume-converter"],
    faqs: [
      { question: "How many mL is 1 teaspoon?", answer: "A metric/medical teaspoon is 5 mL, while a US customary teaspoon is 4.92892 mL." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 12, step: 1 },
  },

  // ==========================================
  // 43-50: TIME AND SPEED
  // ==========================================
  {
    id: "time-unit-converter",
    slug: "time-unit-converter",
    name: "Time Unit Converter",
    shortTitle: "Time Units",
    category: "time-speed",
    icon: "Clock",
    description:
      "Convert between milliseconds, seconds, minutes, hours, days, weeks, and Julian years.",
    seoTitle: "Time Unit Converter – Seconds, Minutes, Hours, Days & Weeks",
    seoDescription:
      "Convert time units instantly: milliseconds, seconds, minutes, hours, days, weeks, and years.",
    keywords: ["time converter", "time unit converter", "hours to minutes"],
    unitIds: TIME_UNITS,
    defaultFrom: "h",
    defaultTo: "min",
    formulaSummary: "All time units convert through the SI base unit, the second (s).",
    howToUse: [
      "Enter a time duration.",
      "Select the source and target time units.",
    ],
    examples: [
      { input: 2.5, fromUnit: "h", toUnit: "min", explanation: "2.5 hours equals 150 minutes." },
    ],
    relatedSlugs: ["seconds-to-minutes", "minutes-to-hours", "hours-to-days", "speed-converter"],
    faqs: [
      { question: "How many days is a year in this converter?", answer: "A Julian year is defined as exactly 365.25 days (31,557,600 seconds)." },
    ],
    references: [BIPM_REF],
    tableDefaults: { start: 1, end: 24, step: 1 },
  },
  {
    id: "seconds-to-minutes",
    slug: "seconds-to-minutes",
    name: "Seconds to Minutes Converter",
    shortTitle: "Seconds to Min",
    category: "time-speed",
    icon: "Clock",
    description:
      "Convert seconds (s) to minutes (min) instantly using min = s ÷ 60.",
    seoTitle: "Seconds to Minutes Converter (s to min)",
    seoDescription:
      "Convert seconds to minutes (s to min) with decimal precision and reference table.",
    keywords: ["seconds to minutes", "s to min", "sec to min"],
    unitIds: TIME_UNITS,
    defaultFrom: "s",
    defaultTo: "min",
    formulaSummary: "min = s ÷ 60",
    howToUse: [
      "Enter the duration in seconds.",
      "View the equivalent in minutes immediately.",
    ],
    examples: [
      { input: 300, fromUnit: "s", toUnit: "min", explanation: "300 seconds equals 5 minutes." },
    ],
    relatedSlugs: ["minutes-to-hours", "hours-to-days", "time-unit-converter"],
    faqs: [
      { question: "How many minutes is 180 seconds?", answer: "180 seconds ÷ 60 = 3 minutes." },
    ],
    references: [BIPM_REF],
    tableDefaults: { start: 30, end: 600, step: 30 },
  },
  {
    id: "minutes-to-hours",
    slug: "minutes-to-hours",
    name: "Minutes to Hours Converter",
    shortTitle: "Minutes to Hours",
    category: "time-speed",
    icon: "Clock",
    description:
      "Convert minutes (min) to decimal hours (h) for timesheets, billing, and scheduling.",
    seoTitle: "Minutes to Hours Converter (min to h) – Timesheet & Decimal",
    seoDescription:
      "Convert minutes to decimal hours (min to h) instantly. Ideal for payroll, timesheets, and project tracking.",
    keywords: ["minutes to hours", "min to hr", "minutes to decimal hours"],
    unitIds: TIME_UNITS,
    defaultFrom: "min",
    defaultTo: "h",
    formulaSummary: "h = min ÷ 60",
    howToUse: [
      "Enter the number of minutes.",
      "Read the decimal hour value for timesheets or schedules.",
    ],
    examples: [
      { input: 45, fromUnit: "min", toUnit: "h", explanation: "45 minutes equals 0.75 hours." },
    ],
    relatedSlugs: ["seconds-to-minutes", "hours-to-days", "time-unit-converter"],
    faqs: [
      { question: "What is 90 minutes in hours?", answer: "90 minutes equals 1.5 hours." },
    ],
    references: [BIPM_REF],
    tableDefaults: { start: 15, end: 480, step: 15 },
  },
  {
    id: "hours-to-days",
    slug: "hours-to-days",
    name: "Hours to Days Converter",
    shortTitle: "Hours to Days",
    category: "time-speed",
    icon: "Clock",
    description:
      "Convert hours (h) to days (d) using 1 day = 24 hours.",
    seoTitle: "Hours to Days Converter (h to d)",
    seoDescription:
      "Convert hours to days (h to d) instantly. 1 day = 24 hours.",
    keywords: ["hours to days", "h to d", "hrs to days"],
    unitIds: TIME_UNITS,
    defaultFrom: "h",
    defaultTo: "d",
    formulaSummary: "d = h ÷ 24",
    howToUse: [
      "Enter the number of hours.",
      "View the number of days immediately.",
    ],
    examples: [
      { input: 72, fromUnit: "h", toUnit: "d", explanation: "72 hours equals 3 days." },
    ],
    relatedSlugs: ["minutes-to-hours", "seconds-to-minutes", "time-unit-converter"],
    faqs: [
      { question: "How many days is 48 hours?", answer: "48 hours equals 2 days." },
    ],
    references: [BIPM_REF],
    tableDefaults: { start: 12, end: 240, step: 12 },
  },
  {
    id: "speed-converter",
    slug: "speed-converter",
    name: "Speed Converter",
    shortTitle: "Speed",
    category: "time-speed",
    icon: "Gauge",
    description:
      "Convert between kilometers per hour (km/h), miles per hour (mph), meters per second (m/s), feet per second, and knots.",
    seoTitle: "Speed Converter – km/h, mph, m/s & Knots",
    seoDescription:
      "Convert speed and velocity units instantly: km/h, mph, m/s, ft/s, and knots.",
    keywords: ["speed converter", "velocity converter", "kmh to mph", "mps to kmh"],
    isPopular: true,
    unitIds: SPEED_UNITS,
    defaultFrom: "kmh",
    defaultTo: "mph",
    formulaSummary: "All speed units convert through meters per second (m/s).",
    howToUse: [
      "Enter a speed value.",
      "Choose your source and target speed units.",
    ],
    examples: [
      { input: 100, fromUnit: "kmh", toUnit: "mph", explanation: "100 km/h equals 62.137119 mph." },
    ],
    relatedSlugs: ["kmh-to-mph", "mph-to-kmh", "mps-to-kmh", "kilometer-to-mile"],
    faqs: [
      { question: "What is 1 knot in km/h?", answer: "1 knot = 1 nautical mile per hour = 1.852 km/h exactly." },
    ],
    references: [NIST_REF, BIPM_REF],
    tableDefaults: { start: 10, end: 150, step: 10 },
  },
  {
    id: "kmh-to-mph",
    slug: "kmh-to-mph",
    name: "Kilometer per Hour to Mile per Hour Converter",
    shortTitle: "km/h to mph",
    category: "time-speed",
    icon: "Gauge",
    description:
      "Convert kilometers per hour (km/h) to miles per hour (mph) using 1 mph = 1.609344 km/h.",
    seoTitle: "km/h to mph Converter – Kilometers per Hour to Miles per Hour",
    seoDescription:
      "Convert km/h to mph instantly. Includes driving speed limit reference table.",
    keywords: ["kmh to mph", "km/h to mph", "kph to mph"],
    unitIds: SPEED_UNITS,
    defaultFrom: "kmh",
    defaultTo: "mph",
    formulaSummary: "mph = km/h ÷ 1.609344",
    howToUse: [
      "Enter speed in km/h.",
      "View the mph equivalent immediately.",
    ],
    examples: [
      { input: 80, fromUnit: "kmh", toUnit: "mph", explanation: "80 km/h equals 49.709695 mph." },
    ],
    relatedSlugs: ["mph-to-kmh", "mps-to-kmh", "speed-converter", "kilometer-to-mile"],
    faqs: [
      { question: "What is 100 km/h in mph?", answer: "100 km/h is approximately 62.137 mph." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 10, end: 160, step: 10 },
  },
  {
    id: "mph-to-kmh",
    slug: "mph-to-kmh",
    name: "Mile per Hour to Kilometer per Hour Converter",
    shortTitle: "mph to km/h",
    category: "time-speed",
    icon: "Gauge",
    description:
      "Convert miles per hour (mph) to kilometers per hour (km/h) using km/h = mph × 1.609344.",
    seoTitle: "mph to km/h Converter – Miles per Hour to Kilometers per Hour",
    seoDescription:
      "Convert mph to km/h instantly. Exact factor: 1 mph = 1.609344 km/h.",
    keywords: ["mph to kmh", "mph to km/h", "mph to kph"],
    unitIds: SPEED_UNITS,
    defaultFrom: "mph",
    defaultTo: "kmh",
    formulaSummary: "km/h = mph × 1.609344",
    howToUse: [
      "Enter speed in mph.",
      "Read the speed in km/h.",
    ],
    examples: [
      { input: 65, fromUnit: "mph", toUnit: "kmh", explanation: "65 mph equals 104.60736 km/h." },
    ],
    relatedSlugs: ["kmh-to-mph", "mps-to-kmh", "speed-converter", "mile-to-kilometer"],
    faqs: [
      { question: "What is 60 mph in km/h?", answer: "60 mph equals 96.56064 km/h." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 10, end: 120, step: 5 },
  },
  {
    id: "mps-to-kmh",
    slug: "mps-to-kmh",
    name: "Meter per Second to Kilometer per Hour Converter",
    shortTitle: "m/s to km/h",
    category: "time-speed",
    icon: "Gauge",
    description:
      "Convert meters per second (m/s) to kilometers per hour (km/h) using km/h = m/s × 3.6.",
    seoTitle: "m/s to km/h Converter – Meter per Second to km/h",
    seoDescription:
      "Convert meters per second to kilometers per hour (m/s to km/h) instantly. Exact factor: × 3.6.",
    keywords: ["m/s to km/h", "mps to kmh", "meter per second to kmh"],
    unitIds: SPEED_UNITS,
    defaultFrom: "mps",
    defaultTo: "kmh",
    formulaSummary: "km/h = m/s × 3.6",
    howToUse: [
      "Enter speed in m/s.",
      "See the exact km/h result immediately.",
    ],
    examples: [
      { input: 10, fromUnit: "mps", toUnit: "kmh", explanation: "10 m/s equals 36 km/h." },
    ],
    relatedSlugs: ["kmh-to-mph", "mph-to-kmh", "speed-converter"],
    faqs: [
      { question: "Why multiply m/s by 3.6?", answer: "Because there are 3,600 seconds in an hour and 1,000 meters in a kilometer: 3,600 / 1,000 = 3.6." },
    ],
    references: [BIPM_REF],
    tableDefaults: { start: 1, end: 40, step: 1 },
  },

  // ==========================================
  // 51-60: DIGITAL STORAGE & ENGINEERING
  // ==========================================
  {
    id: "digital-storage-converter",
    slug: "digital-storage-converter",
    name: "Digital Storage Converter",
    shortTitle: "Digital Storage",
    category: "digital-engineering",
    icon: "HardDrive",
    description:
      "Convert decimal SI storage units (KB, MB, GB, TB, PB) and binary IEC units (KiB, MiB, GiB, TiB) accurately.",
    seoTitle: "Digital Storage Converter – MB, GB, TB, MiB, GiB & TiB",
    seoDescription:
      "Convert digital storage units accurately. Clearly distinguishes decimal (1 GB = 1,000 MB) from binary IEC (1 GiB = 1,024 MiB).",
    keywords: ["digital storage converter", "mb to gb", "gib to gb", "data size converter"],
    isPopular: true,
    unitIds: STORAGE_UNITS,
    defaultFrom: "MB",
    defaultTo: "GB",
    formulaSummary: "Decimal SI uses powers of 1,000; Binary IEC uses powers of 1,024.",
    howToUse: [
      "Enter the data size.",
      "Select decimal (KB, MB, GB, TB) or binary (KiB, MiB, GiB, TiB) units.",
    ],
    examples: [
      { input: 1, fromUnit: "GB", toUnit: "MB", explanation: "1 GB (decimal SI) = 1,000 MB." },
      { input: 1, fromUnit: "GiB", toUnit: "MiB", explanation: "1 GiB (binary IEC) = 1,024 MiB." },
    ],
    relatedSlugs: ["mb-to-gb", "gb-to-mb", "gb-to-tb", "data-transfer-rate-converter"],
    faqs: [
      { question: "What is the difference between GB and GiB?", answer: "GB (Gigabyte) is decimal 10⁹ bytes (1,000 MB), while GiB (Gibibyte) is binary 2³⁰ bytes (1,024 MiB). Operating systems often report GiB while drive manufacturers advertise GB." },
    ],
    references: [IEC_REF],
    tableDefaults: { start: 1, end: 32, step: 1 },
  },
  {
    id: "mb-to-gb",
    slug: "mb-to-gb",
    name: "MB to GB Converter",
    shortTitle: "MB to GB",
    category: "digital-engineering",
    icon: "HardDrive",
    description:
      "Convert megabytes (MB) to gigabytes (GB) in decimal SI (1,000 MB = 1 GB) or compare with binary MiB/GiB.",
    seoTitle: "MB to GB Converter – Megabytes to Gigabytes (1 GB = 1,000 MB)",
    seoDescription:
      "Convert MB to GB instantly. Supports decimal SI (1,000 MB = 1 GB) and binary IEC (1,024 MiB = 1 GiB).",
    keywords: ["mb to gb", "megabytes to gigabytes", "mb to gb converter"],
    isPopular: true,
    unitIds: STORAGE_UNITS,
    defaultFrom: "MB",
    defaultTo: "GB",
    formulaSummary: "GB = MB ÷ 1,000 (Decimal SI) | GiB = MiB ÷ 1,024 (Binary IEC)",
    howToUse: [
      "Enter the size in megabytes (MB).",
      "View the gigabyte (GB) result, or switch to MiB/GiB for binary memory math.",
    ],
    examples: [
      { input: 500, fromUnit: "MB", toUnit: "GB", explanation: "500 MB equals 0.5 GB." },
      { input: 1024, fromUnit: "MiB", toUnit: "GiB", explanation: "1,024 MiB equals 1 GiB." },
    ],
    relatedSlugs: ["gb-to-mb", "gb-to-tb", "digital-storage-converter", "data-transfer-rate-converter"],
    faqs: [
      { question: "Is 1 GB equal to 1,000 MB or 1,024 MB?", answer: "Under SI/IEC standards, 1 GB = 1,000 MB (decimal) and 1 GiB = 1,024 MiB (binary). Both are supported in this converter." },
    ],
    references: [IEC_REF],
    tableDefaults: { start: 100, end: 5000, step: 100 },
  },
  {
    id: "gb-to-mb",
    slug: "gb-to-mb",
    name: "GB to MB Converter",
    shortTitle: "GB to MB",
    category: "digital-engineering",
    icon: "HardDrive",
    description:
      "Convert gigabytes (GB) to megabytes (MB) using 1 GB = 1,000 MB (or GiB to MiB for 1,024).",
    seoTitle: "GB to MB Converter – Gigabytes to Megabytes",
    seoDescription:
      "Convert GB to MB instantly. 1 GB = 1,000 MB (decimal SI) and 1 GiB = 1,024 MiB (binary IEC).",
    keywords: ["gb to mb", "gigabytes to megabytes", "gb to mb converter"],
    unitIds: STORAGE_UNITS,
    defaultFrom: "GB",
    defaultTo: "MB",
    formulaSummary: "MB = GB × 1,000 | MiB = GiB × 1,024",
    howToUse: [
      "Enter the size in gigabytes.",
      "Read the megabyte equivalent immediately.",
    ],
    examples: [
      { input: 4, fromUnit: "GB", toUnit: "MB", explanation: "4 GB equals 4,000 MB." },
    ],
    relatedSlugs: ["mb-to-gb", "gb-to-tb", "digital-storage-converter"],
    faqs: [
      { question: "How many MB is 1 GB?", answer: "1 GB (decimal) = 1,000 MB; 1 GiB (binary) = 1,024 MiB." },
    ],
    references: [IEC_REF],
    tableDefaults: { start: 1, end: 64, step: 1 },
  },
  {
    id: "gb-to-tb",
    slug: "gb-to-tb",
    name: "GB to TB Converter",
    shortTitle: "GB to TB",
    category: "digital-engineering",
    icon: "HardDrive",
    description:
      "Convert gigabytes (GB) to terabytes (TB) using 1 TB = 1,000 GB (and GiB to TiB for 1,024).",
    seoTitle: "GB to TB Converter – Gigabytes to Terabytes",
    seoDescription:
      "Convert GB to TB instantly for cloud storage, SSDs, and backups. 1 TB = 1,000 GB.",
    keywords: ["gb to tb", "gigabytes to terabytes", "gb to tb converter"],
    unitIds: STORAGE_UNITS,
    defaultFrom: "GB",
    defaultTo: "TB",
    formulaSummary: "TB = GB ÷ 1,000 | TiB = GiB ÷ 1,024",
    howToUse: [
      "Enter the storage size in GB.",
      "View the terabyte (TB) value immediately.",
    ],
    examples: [
      { input: 500, fromUnit: "GB", toUnit: "TB", explanation: "500 GB equals 0.5 TB." },
    ],
    relatedSlugs: ["gb-to-mb", "mb-to-gb", "digital-storage-converter"],
    faqs: [
      { question: "How many GB are in 1 TB?", answer: "1 TB = 1,000 GB (decimal SI), while 1 TiB = 1,024 GiB (binary IEC)." },
    ],
    references: [IEC_REF],
    tableDefaults: { start: 100, end: 2000, step: 100 },
  },
  {
    id: "data-transfer-rate-converter",
    slug: "data-transfer-rate-converter",
    name: "Data Transfer Rate Converter",
    shortTitle: "Data Transfer Rate",
    category: "digital-engineering",
    icon: "Wifi",
    description:
      "Convert internet and network speeds between Mbps, Gbps, kbps, MB/s, KB/s, and MiB/s.",
    seoTitle: "Data Transfer Rate Converter – Mbps to MB/s, Gbps & KB/s",
    seoDescription:
      "Convert Mbps to MB/s, Gbps to MB/s, and other bandwidth units accurately. 1 Byte/s = 8 bits/s.",
    keywords: ["data transfer rate converter", "mbps to mb/s", "bandwidth converter"],
    unitIds: DATA_RATE_UNITS,
    defaultFrom: "Mbps",
    defaultTo: "MBps",
    formulaSummary: "MB/s = Mbps ÷ 8 (1 Byte = 8 bits)",
    howToUse: [
      "Enter your internet or transfer speed (e.g., 100 Mbps).",
      "See the actual download speed in MB/s or MiB/s.",
    ],
    examples: [
      { input: 100, fromUnit: "Mbps", toUnit: "MBps", explanation: "A 100 Mbps connection downloads at up to 12.5 MB/s." },
    ],
    relatedSlugs: ["digital-storage-converter", "mb-to-gb", "gb-to-mb"],
    faqs: [
      { question: "Why is MB/s 8 times smaller than Mbps?", answer: "Network speeds are measured in megabits per second (Mbps), while file download sizes are in megabytes per second (MB/s). Since 1 byte = 8 bits, 100 Mbps = 12.5 MB/s." },
    ],
    references: [IEC_REF],
    tableDefaults: { start: 10, end: 1000, step: 50 },
  },
  {
    id: "pressure-converter",
    slug: "pressure-converter",
    name: "Pressure Converter",
    shortTitle: "Pressure",
    category: "digital-engineering",
    icon: "Gauge",
    description:
      "Convert pressure units: Pascal (Pa), kPa, MPa, bar, mbar, psi, standard atmosphere (atm), and Torr/mmHg.",
    seoTitle: "Pressure Converter – PSI, Bar, kPa, Pa, ATM & Torr",
    seoDescription:
      "Convert psi to bar, kPa to psi, atm to Pa, and more with NIST & BIPM pressure standards.",
    keywords: ["pressure converter", "psi to bar", "kpa to psi", "bar to psi"],
    isPopular: true,
    unitIds: PRESSURE_UNITS,
    defaultFrom: "psi",
    defaultTo: "bar",
    formulaSummary: "All pressure units convert through the Pascal (1 Pa = 1 N/m²).",
    howToUse: [
      "Enter the pressure value (e.g., tire pressure in psi).",
      "Choose your target unit such as bar or kPa.",
    ],
    examples: [
      { input: 32, fromUnit: "psi", toUnit: "bar", explanation: "32 psi tire pressure equals 2.206322 bar (220.63 kPa)." },
    ],
    relatedSlugs: ["energy-converter", "power-converter", "temperature-converter"],
    faqs: [
      { question: "How many psi is 1 bar?", answer: "1 bar (100,000 Pa) equals approximately 14.503774 psi." },
    ],
    references: [NIST_REF, BIPM_REF],
    tableDefaults: { start: 10, end: 100, step: 5 },
  },
  {
    id: "energy-converter",
    slug: "energy-converter",
    name: "Energy Converter",
    shortTitle: "Energy",
    category: "digital-engineering",
    icon: "Zap",
    description:
      "Convert Joules (J), kilojoules (kJ), calories (cal), kilocalories (kcal), Watt-hours (Wh), kWh, BTU, and electronvolts (eV).",
    seoTitle: "Energy Converter – Joules, Calories, kcal, kWh & BTU",
    seoDescription:
      "Convert energy units accurately: Joules, kJ, kcal, kWh, BTU, and eV using NIST & BIPM constants.",
    keywords: ["energy converter", "joules to calories", "kwh to joules", "kcal to kj"],
    unitIds: ENERGY_UNITS,
    defaultFrom: "kcal",
    defaultTo: "kJ",
    formulaSummary: "All energy units convert through the SI unit Joule (J). 1 cal = 4.184 J.",
    howToUse: [
      "Enter the energy value.",
      "Select source and destination energy units.",
    ],
    examples: [
      { input: 1, fromUnit: "kWh", toUnit: "MJ", explanation: "1 kilowatt-hour equals 3.6 megajoules." },
    ],
    relatedSlugs: ["power-converter", "pressure-converter", "temperature-converter"],
    faqs: [
      { question: "What is the difference between cal and kcal?", answer: "Food 'Calories' are actually kilocalories (1 kcal = 1,000 thermochemical calories = 4,184 J)." },
    ],
    references: [NIST_REF, BIPM_REF],
    tableDefaults: { start: 100, end: 2500, step: 100 },
  },
  {
    id: "power-converter",
    slug: "power-converter",
    name: "Power Converter",
    shortTitle: "Power",
    category: "digital-engineering",
    icon: "Zap",
    description:
      "Convert Watts (W), kilowatts (kW), megawatts (MW), mechanical horsepower (hp), metric horsepower (PS/CV), and BTU/h.",
    seoTitle: "Power Converter – Watts, kW, Mechanical hp & Metric PS",
    seoDescription:
      "Convert Watts, kW, mechanical horsepower (745.7 W), metric horsepower PS (735.5 W), and BTU/h accurately.",
    keywords: ["power converter", "kw to hp", "watts to horsepower", "ps to kw"],
    unitIds: POWER_UNITS,
    defaultFrom: "kW",
    defaultTo: "hp_mech",
    formulaSummary: "1 mechanical hp = 745.69987 W | 1 metric hp (PS) = 735.49875 W",
    howToUse: [
      "Enter the power value.",
      "Clearly select Mechanical Horsepower (hp) or Metric Horsepower (PS/CV).",
    ],
    examples: [
      { input: 100, fromUnit: "kW", toUnit: "hp_mech", explanation: "100 kW equals 134.102209 mechanical horsepower." },
    ],
    relatedSlugs: ["energy-converter", "pressure-converter", "fuel-economy-converter"],
    faqs: [
      { question: "What is the difference between mechanical hp and metric PS?", answer: "Mechanical (Imperial) horsepower is ~745.7 W, whereas Metric horsepower (PS or CV, common in Europe/India) is 735.49875 W." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 10, end: 300, step: 10 },
  },
  {
    id: "angle-converter",
    slug: "angle-converter",
    name: "Angle Converter",
    shortTitle: "Angle",
    category: "digital-engineering",
    icon: "Compass",
    description:
      "Convert plane angles between degrees (°), radians (rad), gradians (grad), arcminutes (′), arcseconds (″), and revolutions.",
    seoTitle: "Angle Converter – Degrees, Radians, Gradians & Arcminutes",
    seoDescription:
      "Convert degrees to radians, radians to degrees, gradians, arcminutes, and revolutions instantly.",
    keywords: ["angle converter", "degrees to radians", "radians to degrees"],
    unitIds: ANGLE_UNITS,
    defaultFrom: "deg",
    defaultTo: "rad",
    formulaSummary: "rad = deg × (π ÷ 180) | deg = rad × (180 ÷ π)",
    howToUse: [
      "Enter the angle measurement.",
      "Select Degrees, Radians, Gradians, Arcminutes, or Revolutions.",
    ],
    examples: [
      { input: 180, fromUnit: "deg", toUnit: "rad", explanation: "180° equals π radians (3.141593 rad)." },
    ],
    relatedSlugs: ["length-converter", "speed-converter", "power-converter"],
    faqs: [
      { question: "How many degrees are in 1 radian?", answer: "1 radian equals 180 / π ≈ 57.29578 degrees." },
    ],
    references: [BIPM_REF],
    tableDefaults: { start: 0, end: 360, step: 15 },
  },
  {
    id: "fuel-economy-converter",
    slug: "fuel-economy-converter",
    name: "Fuel Economy Converter",
    shortTitle: "Fuel Economy",
    category: "digital-engineering",
    icon: "Fuel",
    description:
      "Convert fuel efficiency between MPG (US), MPG (UK Imperial), km/L, and L/100km using exact reciprocal formulas.",
    seoTitle: "Fuel Economy Converter – MPG (US/UK), km/L & L/100km",
    seoDescription:
      "Convert MPG to L/100km, km/L to MPG, and US vs UK MPG using accurate reciprocal formulas.",
    keywords: ["fuel economy converter", "mpg to l/100km", "km/l to mpg", "mileage converter"],
    unitIds: FUEL_UNITS,
    defaultFrom: "mpg_us",
    defaultTo: "l_100km",
    formulaSummary: "L/100km = 100 ÷ (km/L) | 1 km/L = 2.352146 mpg (US)",
    howToUse: [
      "Enter a positive fuel economy value (greater than 0).",
      "Choose US MPG, UK Imperial MPG, km/L, or L/100km.",
    ],
    examples: [
      { input: 30, fromUnit: "mpg_us", toUnit: "l_100km", explanation: "30 mpg (US) equals 7.840486 L/100km." },
      { input: 15, fromUnit: "km_l", toUnit: "mpg_us", explanation: "15 km/L equals 35.282187 mpg (US)." },
    ],
    relatedSlugs: ["gallon-to-liter", "kilometer-to-mile", "speed-converter"],
    faqs: [
      { question: "Why does L/100km decrease when MPG increases?", answer: "MPG and km/L measure distance per unit fuel (higher is better), whereas L/100km measures fuel per 100 km (lower is better), so they have a reciprocal relationship." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 10, end: 60, step: 5 },
  },
];
