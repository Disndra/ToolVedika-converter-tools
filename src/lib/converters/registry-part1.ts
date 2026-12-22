import type { ConverterDefinition } from "./types";

const LENGTH_UNITS = ["m", "ft", "in", "cm", "mm", "km", "mi", "yd", "nmi", "um"];
const WEIGHT_UNITS = ["kg", "lb", "g", "oz", "mg", "t", "st", "ton_us"];
const TEMP_UNITS = ["C", "F", "K", "R"];
const AREA_UNITS = [
  "sqft",
  "sqm",
  "sqyd",
  "acre",
  "ha",
  "sqkm",
  "sqmi",
  "cent",
  "guntha",
  "ankanam",
];

const NIST_REF = {
  name: "NIST Special Publication 811",
  detail: "Guide for the Use of the International System of Units (SI)",
};
const BIPM_REF = {
  name: "BIPM SI Brochure (9th Edition)",
  detail: "International Bureau of Weights and Measures",
};

export const CONVERTERS_PART_1: ConverterDefinition[] = [
  // ==========================================
  // 1-10: LENGTH AND DISTANCE
  // ==========================================
  {
    id: "length-converter",
    slug: "length-converter",
    name: "Length Converter",
    shortTitle: "Length",
    category: "length-distance",
    icon: "Ruler",
    description:
      "Convert between meters, feet, inches, centimeters, millimeters, kilometers, miles, yards, and nautical miles.",
    seoTitle: "Length Converter – Meters, Feet, Inches, Km & Miles",
    seoDescription:
      "Free online length and distance converter. Instantly convert meters, feet, inches, cm, mm, km, miles, yards, and nautical miles with exact NIST factors.",
    keywords: ["length converter", "distance converter", "metric to imperial length"],
    isPopular: true,
    unitIds: LENGTH_UNITS,
    defaultFrom: "m",
    defaultTo: "ft",
    formulaSummary: "All length units convert through the SI base unit, the meter (m).",
    howToUse: [
      "Enter the numeric length value in the input field.",
      "Select your source unit (e.g., Meter) and destination unit (e.g., Foot).",
      "View the real-time result, formula, and step-by-step calculation below.",
    ],
    examples: [
      { input: 10, fromUnit: "m", toUnit: "ft", explanation: "10 meters equals 32.808399 feet, useful for room or building heights." },
      { input: 5, fromUnit: "km", toUnit: "mi", explanation: "A 5 km run equals approximately 3.106856 miles." },
    ],
    relatedSlugs: ["meter-to-feet", "feet-to-meter", "kilometer-to-mile", "inch-to-centimeter"],
    faqs: [
      { question: "What is the base unit for length conversions?", answer: "All length conversions on ToolVedika use the international meter (m) as the base unit per BIPM and NIST standards." },
      { question: "Are the conversion factors exact?", answer: "Yes. By international agreement, 1 inch = 2.54 cm (0.0254 m) and 1 foot = 0.3048 m exactly." },
    ],
    references: [NIST_REF, BIPM_REF],
    tableDefaults: { start: 1, end: 25, step: 1 },
  },
  {
    id: "meter-to-feet",
    slug: "meter-to-feet",
    name: "Meter to Feet Converter",
    shortTitle: "Meters to Feet",
    category: "length-distance",
    icon: "Ruler",
    description:
      "Convert meters (m) to feet (ft) accurately using the exact international foot definition (1 ft = 0.3048 m).",
    seoTitle: "Meter to Feet Converter (m to ft) – Instant & Accurate",
    seoDescription:
      "Convert meters to feet (m to ft) instantly. Includes exact formula (m ÷ 0.3048), conversion table, and step-by-step calculation.",
    keywords: ["meter to feet", "m to ft", "meters to feet converter"],
    isPopular: true,
    unitIds: LENGTH_UNITS,
    defaultFrom: "m",
    defaultTo: "ft",
    formulaSummary: "ft = m ÷ 0.3048 (or m × 3.280839895)",
    howToUse: [
      "Type the length in meters into the input box.",
      "The equivalent value in feet updates immediately.",
      "Use the swap button to switch to feet-to-meters anytime.",
    ],
    examples: [
      { input: 1, fromUnit: "m", toUnit: "ft", explanation: "1 meter = 3.28084 feet." },
      { input: 100, fromUnit: "m", toUnit: "ft", explanation: "A 100-meter track equals 328.08399 feet." },
    ],
    relatedSlugs: ["feet-to-meter", "length-converter", "yard-to-meter", "centimeter-to-inch"],
    faqs: [
      { question: "How many feet are in 1 meter?", answer: "1 meter equals approximately 3.28084 feet (exact: 1 / 0.3048 ft)." },
      { question: "How do I convert meters to feet mentally?", answer: "Multiply meters by 3.28 for a quick estimate, or use 3.28084 for high precision." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 50, step: 1 },
  },
  {
    id: "feet-to-meter",
    slug: "feet-to-meter",
    name: "Feet to Meter Converter",
    shortTitle: "Feet to Meters",
    category: "length-distance",
    icon: "Ruler",
    description:
      "Convert feet (ft) to meters (m) instantly using the exact factor 1 ft = 0.3048 m.",
    seoTitle: "Feet to Meter Converter (ft to m) – Exact Formula & Table",
    seoDescription:
      "Convert feet to meters (ft to m) accurately. 1 foot = 0.3048 meters exactly. Includes reference table and CSV export.",
    keywords: ["feet to meter", "ft to m", "feet to meters converter"],
    isPopular: true,
    unitIds: LENGTH_UNITS,
    defaultFrom: "ft",
    defaultTo: "m",
    formulaSummary: "m = ft × 0.3048",
    howToUse: [
      "Enter the measurement in feet.",
      "Read the exact meter equivalent right away.",
      "Adjust decimal precision or generate a printable reference table below.",
    ],
    examples: [
      { input: 6, fromUnit: "ft", toUnit: "m", explanation: "6 feet (average doorway/height) equals 1.8288 meters." },
      { input: 10, fromUnit: "ft", toUnit: "m", explanation: "10 feet equals 3.048 meters." },
    ],
    relatedSlugs: ["meter-to-feet", "length-converter", "square-feet-to-square-meter", "inch-to-centimeter"],
    faqs: [
      { question: "What is 1 foot in meters?", answer: "1 international foot is defined as exactly 0.3048 meters." },
      { question: "How many meters is 6 feet?", answer: "6 feet × 0.3048 = 1.8288 meters." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 50, step: 1 },
  },
  {
    id: "kilometer-to-mile",
    slug: "kilometer-to-mile",
    name: "Kilometer to Mile Converter",
    shortTitle: "Km to Miles",
    category: "length-distance",
    icon: "Ruler",
    description:
      "Convert kilometers (km) to statute miles (mi) with exact international mile standards.",
    seoTitle: "Kilometer to Mile Converter (km to mi) – Free & Accurate",
    seoDescription:
      "Convert kilometers to miles (km to mi) instantly. 1 mile = 1.609344 km. Includes common race distances and reference table.",
    keywords: ["km to miles", "kilometer to mile", "kilometers to miles converter"],
    isPopular: true,
    unitIds: LENGTH_UNITS,
    defaultFrom: "km",
    defaultTo: "mi",
    formulaSummary: "mi = km ÷ 1.609344",
    howToUse: [
      "Enter the distance in kilometers.",
      "View the converted distance in miles immediately.",
      "Check the reference table for common 5K, 10K, and marathon distances.",
    ],
    examples: [
      { input: 10, fromUnit: "km", toUnit: "mi", explanation: "A 10K race equals 6.213712 miles." },
      { input: 42.195, fromUnit: "km", toUnit: "mi", explanation: "A full marathon (42.195 km) equals 26.218757 miles." },
    ],
    relatedSlugs: ["mile-to-kilometer", "kmh-to-mph", "length-converter", "nautical-mile-converter"],
    faqs: [
      { question: "How many miles is 1 kilometer?", answer: "1 kilometer is approximately 0.621371 miles (exact: 1 / 1.609344)." },
      { question: "How many miles is 5 km?", answer: "5 km equals approximately 3.10686 miles." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 100, step: 5 },
  },
  {
    id: "mile-to-kilometer",
    slug: "mile-to-kilometer",
    name: "Mile to Kilometer Converter",
    shortTitle: "Miles to Km",
    category: "length-distance",
    icon: "Ruler",
    description:
      "Convert statute miles (mi) to kilometers (km) using the exact factor 1 mi = 1.609344 km.",
    seoTitle: "Mile to Kilometer Converter (mi to km) – Exact Conversion",
    seoDescription:
      "Convert miles to kilometers (mi to km) instantly. 1 mile = 1.609344 km exactly. Includes table and formula.",
    keywords: ["miles to km", "mile to kilometer", "mi to km"],
    unitIds: LENGTH_UNITS,
    defaultFrom: "mi",
    defaultTo: "km",
    formulaSummary: "km = mi × 1.609344",
    howToUse: [
      "Enter the distance in miles.",
      "Read the exact distance in kilometers.",
    ],
    examples: [
      { input: 1, fromUnit: "mi", toUnit: "km", explanation: "1 mile = 1.609344 kilometers." },
      { input: 26.2, fromUnit: "mi", toUnit: "km", explanation: "26.2 miles equals 42.164813 kilometers." },
    ],
    relatedSlugs: ["kilometer-to-mile", "mph-to-kmh", "length-converter", "nautical-mile-converter"],
    faqs: [
      { question: "How many kilometers are in a mile?", answer: "There are exactly 1.609344 kilometers in 1 international statute mile." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 50, step: 1 },
  },
  {
    id: "centimeter-to-inch",
    slug: "centimeter-to-inch",
    name: "Centimeter to Inch Converter",
    shortTitle: "Cm to Inches",
    category: "length-distance",
    icon: "Ruler",
    description:
      "Convert centimeters (cm) to inches (in) using the exact definition 1 inch = 2.54 cm.",
    seoTitle: "Centimeter to Inch Converter (cm to in) – Instant Result",
    seoDescription:
      "Convert cm to inches instantly. Formula: inches = cm ÷ 2.54. Includes height and screen size reference values.",
    keywords: ["cm to inches", "centimeter to inch", "cm to in"],
    isPopular: true,
    unitIds: LENGTH_UNITS,
    defaultFrom: "cm",
    defaultTo: "in",
    formulaSummary: "in = cm ÷ 2.54",
    howToUse: [
      "Enter the measurement in centimeters.",
      "Get the exact inch equivalent immediately.",
    ],
    examples: [
      { input: 30, fromUnit: "cm", toUnit: "in", explanation: "A standard 30 cm ruler equals 11.811024 inches." },
      { input: 170, fromUnit: "cm", toUnit: "in", explanation: "170 cm height equals 66.929134 inches (approx. 5 ft 7 in)." },
    ],
    relatedSlugs: ["inch-to-centimeter", "millimeter-to-inch", "meter-to-feet", "length-converter"],
    faqs: [
      { question: "How do I convert cm to inches?", answer: "Divide the number of centimeters by 2.54, since 1 inch equals exactly 2.54 cm." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 50, step: 1 },
  },
  {
    id: "inch-to-centimeter",
    slug: "inch-to-centimeter",
    name: "Inch to Centimeter Converter",
    shortTitle: "Inches to Cm",
    category: "length-distance",
    icon: "Ruler",
    description:
      "Convert inches (in) to centimeters (cm) using the exact international standard: 1 in = 2.54 cm.",
    seoTitle: "Inch to Centimeter Converter (in to cm) – Exact 2.54 Factor",
    seoDescription:
      "Convert inches to centimeters (in to cm) accurately. 1 inch = 2.54 cm exactly. Includes reference table and examples.",
    keywords: ["inches to cm", "inch to centimeter", "in to cm"],
    unitIds: LENGTH_UNITS,
    defaultFrom: "in",
    defaultTo: "cm",
    formulaSummary: "cm = in × 2.54",
    howToUse: [
      "Enter the length in inches.",
      "The centimeter value appears immediately.",
    ],
    examples: [
      { input: 1, fromUnit: "in", toUnit: "cm", explanation: "1 inch = 2.54 centimeters." },
      { input: 15.6, fromUnit: "in", toUnit: "cm", explanation: "A 15.6-inch laptop diagonal equals 39.624 cm." },
    ],
    relatedSlugs: ["centimeter-to-inch", "millimeter-to-inch", "feet-to-meter", "length-converter"],
    faqs: [
      { question: "How many cm is 1 inch?", answer: "1 inch is defined as exactly 2.54 centimeters." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 36, step: 1 },
  },
  {
    id: "millimeter-to-inch",
    slug: "millimeter-to-inch",
    name: "Millimeter to Inch Converter",
    shortTitle: "Mm to Inches",
    category: "length-distance",
    icon: "Ruler",
    description:
      "Convert millimeters (mm) to inches (in) for engineering, machining, and hardware sizing.",
    seoTitle: "Millimeter to Inch Converter (mm to in) – Engineering Precision",
    seoDescription:
      "Convert millimeters to inches (mm to in) with configurable decimal precision. 1 inch = 25.4 mm exactly.",
    keywords: ["mm to inches", "millimeter to inch", "mm to in"],
    unitIds: LENGTH_UNITS,
    defaultFrom: "mm",
    defaultTo: "in",
    formulaSummary: "in = mm ÷ 25.4",
    howToUse: [
      "Enter the millimeter value.",
      "Select desired decimal precision (up to 12 digits) for machining tolerances.",
    ],
    examples: [
      { input: 25.4, fromUnit: "mm", toUnit: "in", explanation: "25.4 mm equals exactly 1 inch." },
      { input: 10, fromUnit: "mm", toUnit: "in", explanation: "A 10 mm wrench size equals 0.393701 inches." },
    ],
    relatedSlugs: ["inch-to-centimeter", "centimeter-to-inch", "length-converter", "meter-to-feet"],
    faqs: [
      { question: "How many millimeters are in an inch?", answer: "There are exactly 25.4 millimeters in 1 inch." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 30, step: 1 },
  },
  {
    id: "yard-to-meter",
    slug: "yard-to-meter",
    name: "Yard to Meter Converter",
    shortTitle: "Yards to Meters",
    category: "length-distance",
    icon: "Ruler",
    description:
      "Convert yards (yd) to meters (m) using the exact factor 1 yd = 0.9144 m.",
    seoTitle: "Yard to Meter Converter (yd to m) – Exact Conversion",
    seoDescription:
      "Convert yards to meters (yd to m) instantly. 1 yard = 0.9144 meters exactly. Great for sports fields, fabric, and landscaping.",
    keywords: ["yard to meter", "yd to m", "yards to meters"],
    unitIds: LENGTH_UNITS,
    defaultFrom: "yd",
    defaultTo: "m",
    formulaSummary: "m = yd × 0.9144",
    howToUse: [
      "Enter the distance in yards.",
      "View the exact result in meters.",
    ],
    examples: [
      { input: 100, fromUnit: "yd", toUnit: "m", explanation: "A 100-yard football field equals 91.44 meters." },
    ],
    relatedSlugs: ["meter-to-feet", "feet-to-meter", "square-yard-to-square-feet", "length-converter"],
    faqs: [
      { question: "How many meters is 1 yard?", answer: "1 international yard is exactly 0.9144 meters (3 feet)." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 50, step: 1 },
  },
  {
    id: "nautical-mile-converter",
    slug: "nautical-mile-converter",
    name: "Nautical Mile Converter",
    shortTitle: "Nautical Miles",
    category: "length-distance",
    icon: "Compass",
    description:
      "Convert international nautical miles (nmi) to kilometers, statute miles, meters, and feet.",
    seoTitle: "Nautical Mile Converter (nmi to km, mi, m) – Aviation & Marine",
    seoDescription:
      "Convert nautical miles to kilometers, miles, meters, and feet. 1 international nautical mile = 1,852 meters exactly.",
    keywords: ["nautical mile converter", "nmi to km", "nautical miles to miles"],
    unitIds: LENGTH_UNITS,
    defaultFrom: "nmi",
    defaultTo: "km",
    formulaSummary: "km = nmi × 1.852 (exact BIPM/IHO definition)",
    howToUse: [
      "Enter the distance in nautical miles.",
      "Choose your target unit such as Kilometers or Statute Miles.",
    ],
    examples: [
      { input: 1, fromUnit: "nmi", toUnit: "km", explanation: "1 nautical mile equals exactly 1.852 kilometers." },
      { input: 100, fromUnit: "nmi", toUnit: "mi", explanation: "100 nautical miles equals 115.077945 statute miles." },
    ],
    relatedSlugs: ["kilometer-to-mile", "mile-to-kilometer", "speed-converter", "length-converter"],
    faqs: [
      { question: "What is 1 nautical mile in km?", answer: "1 international nautical mile is defined as exactly 1,852 meters (1.852 km)." },
    ],
    references: [BIPM_REF],
    tableDefaults: { start: 1, end: 50, step: 1 },
  },

  // ==========================================
  // 11-18: WEIGHT AND MASS
  // ==========================================
  {
    id: "weight-converter",
    slug: "weight-converter",
    name: "Weight Converter",
    shortTitle: "Weight & Mass",
    category: "weight-mass",
    icon: "Scale",
    description:
      "Convert between kilograms, pounds, grams, ounces, milligrams, metric tonnes, stones, and US short tons.",
    seoTitle: "Weight & Mass Converter – Kg, Lbs, Grams, Ounces & Stones",
    seoDescription:
      "Free online weight and mass converter. Convert kg, lbs, grams, ounces, mg, tonnes, and stones with exact NIST conversion factors.",
    keywords: ["weight converter", "mass converter", "kg to lbs", "grams to ounces"],
    isPopular: true,
    unitIds: WEIGHT_UNITS,
    defaultFrom: "kg",
    defaultTo: "lb",
    formulaSummary: "All mass units convert through the SI base unit, the kilogram (kg).",
    howToUse: [
      "Enter the weight or mass value.",
      "Choose the source and destination units.",
      "View the converted weight, formula, and reference table.",
    ],
    examples: [
      { input: 70, fromUnit: "kg", toUnit: "lb", explanation: "70 kg equals 154.323584 pounds." },
      { input: 500, fromUnit: "g", toUnit: "oz", explanation: "500 grams equals 17.636981 ounces." },
    ],
    relatedSlugs: ["kg-to-lbs", "lbs-to-kg", "gram-to-ounce", "tonne-to-kilogram"],
    faqs: [
      { question: "What is the exact relationship between kg and lb?", answer: "1 avoirdupois pound is defined by NIST as exactly 0.45359237 kilograms." },
    ],
    references: [NIST_REF, BIPM_REF],
    tableDefaults: { start: 1, end: 50, step: 1 },
  },
  {
    id: "kg-to-lbs",
    slug: "kg-to-lbs",
    name: "Kilogram to Pound Converter",
    shortTitle: "Kg to Lbs",
    category: "weight-mass",
    icon: "Scale",
    description:
      "Convert kilograms (kg) to pounds (lbs) using the exact international avoirdupois pound (1 lb = 0.45359237 kg).",
    seoTitle: "Kilogram to Pound Converter (kg to lbs) – Fast & Accurate",
    seoDescription:
      "Convert kg to lbs instantly. 1 kg ≈ 2.20462262 lbs. Includes 1–100 kg reference table, formula, and CSV download.",
    keywords: ["kg to lbs", "kilogram to pound", "kilos to pounds"],
    isPopular: true,
    unitIds: WEIGHT_UNITS,
    defaultFrom: "kg",
    defaultTo: "lb",
    formulaSummary: "lb = kg ÷ 0.45359237 (≈ kg × 2.20462262)",
    howToUse: [
      "Enter the weight in kilograms.",
      "The equivalent weight in pounds is calculated automatically.",
    ],
    examples: [
      { input: 1, fromUnit: "kg", toUnit: "lb", explanation: "1 kg = 2.204623 lbs." },
      { input: 23, fromUnit: "kg", toUnit: "lb", explanation: "A 23 kg airline baggage limit equals 50.70632 lbs." },
    ],
    relatedSlugs: ["lbs-to-kg", "weight-converter", "stone-to-kilogram", "tonne-to-kilogram"],
    faqs: [
      { question: "How many pounds is 1 kg?", answer: "1 kilogram equals approximately 2.20462262 pounds." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 100, step: 1 },
  },
  {
    id: "lbs-to-kg",
    slug: "lbs-to-kg",
    name: "Pound to Kilogram Converter",
    shortTitle: "Lbs to Kg",
    category: "weight-mass",
    icon: "Scale",
    description:
      "Convert pounds (lbs) to kilograms (kg) using the exact factor 1 lb = 0.45359237 kg.",
    seoTitle: "Pound to Kilogram Converter (lbs to kg) – Exact Formula",
    seoDescription:
      "Convert lbs to kg accurately. 1 pound = 0.45359237 kilograms. Includes common body weight and shipping reference table.",
    keywords: ["lbs to kg", "pound to kilogram", "pounds to kilos"],
    isPopular: true,
    unitIds: WEIGHT_UNITS,
    defaultFrom: "lb",
    defaultTo: "kg",
    formulaSummary: "kg = lb × 0.45359237",
    howToUse: [
      "Enter the weight in pounds.",
      "Read the converted value in kilograms.",
    ],
    examples: [
      { input: 150, fromUnit: "lb", toUnit: "kg", explanation: "150 lbs equals 68.038856 kg." },
      { input: 50, fromUnit: "lb", toUnit: "kg", explanation: "50 lbs equals 22.679619 kg." },
    ],
    relatedSlugs: ["kg-to-lbs", "weight-converter", "ounce-to-gram", "stone-to-kilogram"],
    faqs: [
      { question: "How many kg is 1 pound?", answer: "1 avoirdupois pound is exactly 0.45359237 kilograms." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 100, step: 1 },
  },
  {
    id: "gram-to-ounce",
    slug: "gram-to-ounce",
    name: "Gram to Ounce Converter",
    shortTitle: "Grams to Ounces",
    category: "weight-mass",
    icon: "Scale",
    description:
      "Convert grams (g) to avoirdupois ounces (oz) for cooking, nutrition, and postal weights.",
    seoTitle: "Gram to Ounce Converter (g to oz) – Cooking & Postal",
    seoDescription:
      "Convert grams to ounces (g to oz) instantly. 1 oz = 28.349523125 g. Includes recipe reference table.",
    keywords: ["gram to ounce", "g to oz", "grams to ounces"],
    unitIds: WEIGHT_UNITS,
    defaultFrom: "g",
    defaultTo: "oz",
    formulaSummary: "oz = g ÷ 28.349523125",
    howToUse: [
      "Enter the weight in grams.",
      "See the exact ounce value immediately.",
    ],
    examples: [
      { input: 100, fromUnit: "g", toUnit: "oz", explanation: "100 grams equals 3.527396 ounces." },
    ],
    relatedSlugs: ["ounce-to-gram", "milligram-to-gram", "weight-converter", "kg-to-lbs"],
    faqs: [
      { question: "How many grams in an ounce?", answer: "1 avoirdupois ounce equals 28.349523125 grams." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 10, end: 500, step: 10 },
  },
  {
    id: "ounce-to-gram",
    slug: "ounce-to-gram",
    name: "Ounce to Gram Converter",
    shortTitle: "Ounces to Grams",
    category: "weight-mass",
    icon: "Scale",
    description:
      "Convert avoirdupois ounces (oz) to grams (g) with exact NIST precision.",
    seoTitle: "Ounce to Gram Converter (oz to g) – Exact Recipe & Mass Tool",
    seoDescription:
      "Convert ounces to grams (oz to g) instantly. 1 oz = 28.349523125 g. Ideal for baking, cooking, and shipping.",
    keywords: ["ounce to gram", "oz to g", "ounces to grams"],
    unitIds: WEIGHT_UNITS,
    defaultFrom: "oz",
    defaultTo: "g",
    formulaSummary: "g = oz × 28.349523125",
    howToUse: [
      "Enter the weight in ounces.",
      "Read the gram equivalent instantly.",
    ],
    examples: [
      { input: 8, fromUnit: "oz", toUnit: "g", explanation: "8 oz (half a pound) equals 226.796185 grams." },
    ],
    relatedSlugs: ["gram-to-ounce", "lbs-to-kg", "weight-converter", "milligram-to-gram"],
    faqs: [
      { question: "Is this fluid ounces or weight ounces?", answer: "This converter measures mass/weight (avoirdupois ounces). For liquid volume, use our Volume Converter." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 32, step: 1 },
  },
  {
    id: "tonne-to-kilogram",
    slug: "tonne-to-kilogram",
    name: "Tonne to Kilogram Converter",
    shortTitle: "Tonnes to Kg",
    category: "weight-mass",
    icon: "Scale",
    description:
      "Convert metric tonnes (t) to kilograms (kg), US short tons, and pounds.",
    seoTitle: "Tonne to Kilogram Converter (t to kg) – Metric & US Tons",
    seoDescription:
      "Convert metric tonnes to kilograms (1 t = 1,000 kg) and compare with US short tons.",
    keywords: ["tonne to kg", "metric ton to kilogram", "t to kg"],
    unitIds: WEIGHT_UNITS,
    defaultFrom: "t",
    defaultTo: "kg",
    formulaSummary: "kg = t × 1,000",
    howToUse: [
      "Enter the mass in metric tonnes.",
      "View the result in kilograms or switch to US short tons.",
    ],
    examples: [
      { input: 2.5, fromUnit: "t", toUnit: "kg", explanation: "2.5 metric tonnes equals 2,500 kilograms." },
    ],
    relatedSlugs: ["weight-converter", "kg-to-lbs", "lbs-to-kg"],
    faqs: [
      { question: "What is the difference between a metric tonne and a US ton?", answer: "1 metric tonne = 1,000 kg (2,204.62 lb), whereas 1 US short ton = 2,000 lb (907.185 kg)." },
    ],
    references: [BIPM_REF],
    tableDefaults: { start: 1, end: 25, step: 1 },
  },
  {
    id: "milligram-to-gram",
    slug: "milligram-to-gram",
    name: "Milligram to Gram Converter",
    shortTitle: "Mg to Grams",
    category: "weight-mass",
    icon: "Scale",
    description:
      "Convert milligrams (mg) to grams (g) for laboratory, pharmaceutical, and nutrition calculations.",
    seoTitle: "Milligram to Gram Converter (mg to g) – Exact SI Metric",
    seoDescription:
      "Convert milligrams to grams (mg to g) instantly. 1,000 mg = 1 g exactly.",
    keywords: ["mg to g", "milligram to gram", "milligrams to grams"],
    unitIds: WEIGHT_UNITS,
    defaultFrom: "mg",
    defaultTo: "g",
    formulaSummary: "g = mg ÷ 1,000",
    howToUse: [
      "Enter the value in milligrams.",
      "View the gram value immediately.",
    ],
    examples: [
      { input: 500, fromUnit: "mg", toUnit: "g", explanation: "500 mg equals 0.5 grams." },
    ],
    relatedSlugs: ["gram-to-ounce", "ounce-to-gram", "weight-converter"],
    faqs: [
      { question: "How many mg are in 1 gram?", answer: "There are exactly 1,000 milligrams in 1 gram." },
    ],
    references: [BIPM_REF],
    tableDefaults: { start: 100, end: 2000, step: 100 },
  },
  {
    id: "stone-to-kilogram",
    slug: "stone-to-kilogram",
    name: "Stone to Kilogram Converter",
    shortTitle: "Stone to Kg",
    category: "weight-mass",
    icon: "Scale",
    description:
      "Convert UK stones (st) to kilograms (kg) and pounds using 1 stone = 14 lb = 6.35029318 kg.",
    seoTitle: "Stone to Kilogram Converter (st to kg) – UK Weight Tool",
    seoDescription:
      "Convert stones to kilograms (st to kg) accurately. 1 stone = 6.35029318 kg (14 pounds).",
    keywords: ["stone to kg", "st to kg", "stones to kilograms"],
    unitIds: WEIGHT_UNITS,
    defaultFrom: "st",
    defaultTo: "kg",
    formulaSummary: "kg = st × 6.35029318",
    howToUse: [
      "Enter the weight in stones.",
      "See the exact kilogram equivalent.",
    ],
    examples: [
      { input: 11, fromUnit: "st", toUnit: "kg", explanation: "11 stone equals 69.853225 kilograms." },
    ],
    relatedSlugs: ["kg-to-lbs", "lbs-to-kg", "weight-converter"],
    faqs: [
      { question: "How many kg is 1 stone?", answer: "1 British stone equals 14 avoirdupois pounds, or exactly 6.35029318 kg." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 25, step: 1 },
  },

  // ==========================================
  // 19-24: TEMPERATURE
  // ==========================================
  {
    id: "temperature-converter",
    slug: "temperature-converter",
    name: "Temperature Converter",
    shortTitle: "Temperature",
    category: "temperature",
    icon: "Thermometer",
    description:
      "Convert between Celsius (°C), Fahrenheit (°F), Kelvin (K), and Rankine (°R) with absolute zero validation.",
    seoTitle: "Temperature Converter – Celsius, Fahrenheit, Kelvin & Rankine",
    seoDescription:
      "Convert Celsius, Fahrenheit, Kelvin, and Rankine instantly with exact offset formulas and absolute zero protection.",
    keywords: ["temperature converter", "celsius to fahrenheit", "kelvin converter"],
    isPopular: true,
    unitIds: TEMP_UNITS,
    defaultFrom: "C",
    defaultTo: "F",
    formulaSummary: "Offset scale conversions routed through Kelvin (0 °C = 273.15 K).",
    howToUse: [
      "Enter a temperature value (decimals and negative values supported above absolute zero).",
      "Select the source and target temperature scales.",
    ],
    examples: [
      { input: 0, fromUnit: "C", toUnit: "F", explanation: "0 °C (freezing point of water) = 32 °F." },
      { input: 100, fromUnit: "C", toUnit: "F", explanation: "100 °C (boiling point of water) = 212 °F." },
    ],
    relatedSlugs: ["celsius-to-fahrenheit", "fahrenheit-to-celsius", "celsius-to-kelvin", "kelvin-to-celsius"],
    faqs: [
      { question: "Why are temperatures below -273.15 °C rejected?", answer: "-273.15 °C (0 K / -459.67 °F) is absolute zero, the lowest physically possible thermodynamic temperature." },
    ],
    references: [BIPM_REF, NIST_REF],
    tableDefaults: { start: -20, end: 100, step: 10 },
  },
  {
    id: "celsius-to-fahrenheit",
    slug: "celsius-to-fahrenheit",
    name: "Celsius to Fahrenheit Converter",
    shortTitle: "°C to °F",
    category: "temperature",
    icon: "Thermometer",
    description:
      "Convert degrees Celsius (°C) to degrees Fahrenheit (°F) using °F = (°C × 9/5) + 32.",
    seoTitle: "Celsius to Fahrenheit Converter (°C to °F) – Exact Formula",
    seoDescription:
      "Convert Celsius to Fahrenheit (°C to °F) instantly. 0 °C = 32 °F, 100 °C = 212 °F. Includes weather & cooking reference table.",
    keywords: ["celsius to fahrenheit", "c to f", "centigrade to fahrenheit"],
    isPopular: true,
    unitIds: TEMP_UNITS,
    defaultFrom: "C",
    defaultTo: "F",
    formulaSummary: "°F = (°C × 9/5) + 32",
    howToUse: [
      "Enter the temperature in Celsius.",
      "View the exact Fahrenheit temperature and step-by-step calculation.",
    ],
    examples: [
      { input: 37, fromUnit: "C", toUnit: "F", explanation: "Normal human body temperature 37 °C = 98.6 °F." },
      { input: -40, fromUnit: "C", toUnit: "F", explanation: "-40 °C is equal to -40 °F." },
    ],
    relatedSlugs: ["fahrenheit-to-celsius", "celsius-to-kelvin", "temperature-converter", "fahrenheit-to-kelvin"],
    faqs: [
      { question: "What is 0 °C in Fahrenheit?", answer: "0 °C equals 32 °F." },
      { question: "What is 100 °C in Fahrenheit?", answer: "100 °C equals 212 °F." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: -20, end: 50, step: 5 },
  },
  {
    id: "fahrenheit-to-celsius",
    slug: "fahrenheit-to-celsius",
    name: "Fahrenheit to Celsius Converter",
    shortTitle: "°F to °C",
    category: "temperature",
    icon: "Thermometer",
    description:
      "Convert degrees Fahrenheit (°F) to degrees Celsius (°C) using °C = (°F − 32) × 5/9.",
    seoTitle: "Fahrenheit to Celsius Converter (°F to °C) – Instant Result",
    seoDescription:
      "Convert Fahrenheit to Celsius (°F to °C) accurately. Includes oven, weather, and fever temperature reference table.",
    keywords: ["fahrenheit to celsius", "f to c", "fahrenheit to centigrade"],
    isPopular: true,
    unitIds: TEMP_UNITS,
    defaultFrom: "F",
    defaultTo: "C",
    formulaSummary: "°C = (°F − 32) × 5/9",
    howToUse: [
      "Enter the temperature in Fahrenheit.",
      "See the Celsius conversion immediately.",
    ],
    examples: [
      { input: 98.6, fromUnit: "F", toUnit: "C", explanation: "98.6 °F equals 37 °C." },
      { input: 350, fromUnit: "F", toUnit: "C", explanation: "350 °F oven temperature equals 176.6667 °C." },
    ],
    relatedSlugs: ["celsius-to-fahrenheit", "fahrenheit-to-kelvin", "temperature-converter", "kelvin-to-celsius"],
    faqs: [
      { question: "How do I convert Fahrenheit to Celsius?", answer: "Subtract 32 from the Fahrenheit value, then multiply by 5/9." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 0, end: 220, step: 10 },
  },
  {
    id: "celsius-to-kelvin",
    slug: "celsius-to-kelvin",
    name: "Celsius to Kelvin Converter",
    shortTitle: "°C to K",
    category: "temperature",
    icon: "Thermometer",
    description:
      "Convert degrees Celsius (°C) to Kelvin (K) using the exact SI offset K = °C + 273.15.",
    seoTitle: "Celsius to Kelvin Converter (°C to K) – Exact SI Offset",
    seoDescription:
      "Convert Celsius to Kelvin (°C to K) instantly. K = °C + 273.15 exactly. Built for physics and chemistry.",
    keywords: ["celsius to kelvin", "c to k", "centigrade to kelvin"],
    unitIds: TEMP_UNITS,
    defaultFrom: "C",
    defaultTo: "K",
    formulaSummary: "K = °C + 273.15",
    howToUse: [
      "Enter a Celsius temperature (≥ -273.15 °C).",
      "Read the absolute temperature in Kelvin.",
    ],
    examples: [
      { input: 25, fromUnit: "C", toUnit: "K", explanation: "25 °C (room temperature) equals 298.15 K." },
    ],
    relatedSlugs: ["kelvin-to-celsius", "celsius-to-fahrenheit", "temperature-converter"],
    faqs: [
      { question: "Why add 273.15 to Celsius?", answer: "By SI definition, 0 °C is 273.15 K above absolute zero (0 K)." },
    ],
    references: [BIPM_REF],
    tableDefaults: { start: -50, end: 150, step: 10 },
  },
  {
    id: "kelvin-to-celsius",
    slug: "kelvin-to-celsius",
    name: "Kelvin to Celsius Converter",
    shortTitle: "K to °C",
    category: "temperature",
    icon: "Thermometer",
    description:
      "Convert Kelvin (K) to degrees Celsius (°C) using °C = K − 273.15.",
    seoTitle: "Kelvin to Celsius Converter (K to °C) – Exact Formula",
    seoDescription:
      "Convert Kelvin to Celsius (K to °C) instantly. °C = K − 273.15. Rejects negative Kelvin values below absolute zero.",
    keywords: ["kelvin to celsius", "k to c", "kelvin to centigrade"],
    unitIds: TEMP_UNITS,
    defaultFrom: "K",
    defaultTo: "C",
    formulaSummary: "°C = K − 273.15",
    howToUse: [
      "Enter a non-negative Kelvin value (≥ 0 K).",
      "View the Celsius equivalent immediately.",
    ],
    examples: [
      { input: 273.15, fromUnit: "K", toUnit: "C", explanation: "273.15 K equals 0 °C." },
    ],
    relatedSlugs: ["celsius-to-kelvin", "fahrenheit-to-kelvin", "temperature-converter"],
    faqs: [
      { question: "Can Kelvin be negative?", answer: "No. 0 K is absolute zero, so negative Kelvin values are physically invalid." },
    ],
    references: [BIPM_REF],
    tableDefaults: { start: 0, end: 400, step: 25 },
  },
  {
    id: "fahrenheit-to-kelvin",
    slug: "fahrenheit-to-kelvin",
    name: "Fahrenheit to Kelvin Converter",
    shortTitle: "°F to K",
    category: "temperature",
    icon: "Thermometer",
    description:
      "Convert degrees Fahrenheit (°F) to Kelvin (K) using K = (°F − 32) × 5/9 + 273.15.",
    seoTitle: "Fahrenheit to Kelvin Converter (°F to K) – Scientific Tool",
    seoDescription:
      "Convert Fahrenheit to Kelvin (°F to K) with exact offset math and step-by-step explanation.",
    keywords: ["fahrenheit to kelvin", "f to k"],
    unitIds: TEMP_UNITS,
    defaultFrom: "F",
    defaultTo: "K",
    formulaSummary: "K = (°F − 32) × 5/9 + 273.15",
    howToUse: [
      "Enter the Fahrenheit temperature (≥ -459.67 °F).",
      "View the exact Kelvin value.",
    ],
    examples: [
      { input: 32, fromUnit: "F", toUnit: "K", explanation: "32 °F equals 273.15 K." },
    ],
    relatedSlugs: ["fahrenheit-to-celsius", "celsius-to-kelvin", "temperature-converter"],
    faqs: [
      { question: "What is absolute zero in Fahrenheit?", answer: "Absolute zero (0 K) is -459.67 °F." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 0, end: 250, step: 25 },
  },

  // ==========================================
  // 25-34: AREA AND LAND MEASUREMENT
  // ==========================================
  {
    id: "area-converter",
    slug: "area-converter",
    name: "Area Converter",
    shortTitle: "Area & Land",
    category: "area-land",
    icon: "Map",
    description:
      "Convert square feet, square meters, acres, hectares, square yards, square kilometers, and Indian land units (Cent, Guntha, Ankanam).",
    seoTitle: "Area & Land Converter – Sq Ft, Sq M, Acres, Hectares, Cent, Guntha",
    seoDescription:
      "Convert square feet, square meters, acres, hectares, sq yards, cent, guntha, and ankanam with configurable regional presets.",
    keywords: ["area converter", "land area converter", "sq ft to sq m", "indian land units"],
    isPopular: true,
    unitIds: AREA_UNITS,
    defaultFrom: "sqft",
    defaultTo: "sqm",
    formulaSummary: "All area units convert through the SI unit square meter (m²).",
    howToUse: [
      "Enter the land or surface area value.",
      "Choose source and destination units, including regional Indian units if needed.",
      "If using Cent, Guntha, or Ankanam, select the regional preset matching your state.",
    ],
    examples: [
      { input: 1000, fromUnit: "sqft", toUnit: "sqm", explanation: "A 1,000 sq ft apartment equals 92.90304 m²." },
      { input: 1, fromUnit: "acre", toUnit: "sqft", explanation: "1 acre equals 43,560 sq ft." },
    ],
    relatedSlugs: ["square-feet-to-square-meter", "acre-to-square-feet", "cent-to-square-feet", "guntha-to-acre"],
    faqs: [
      { question: "Are regional Indian land units configurable?", answer: "Yes. Units like Guntha, Ankanam, and Cent include regional preset selectors so you can match local revenue standards." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 100, end: 2000, step: 100 },
  },
  {
    id: "square-feet-to-square-meter",
    slug: "square-feet-to-square-meter",
    name: "Square Feet to Square Meter Converter",
    shortTitle: "Sq Ft to Sq M",
    category: "area-land",
    icon: "Map",
    description:
      "Convert square feet (sq ft) to square meters (m²) using 1 sq ft = 0.09290304 m².",
    seoTitle: "Square Feet to Square Meter Converter (sq ft to m²)",
    seoDescription:
      "Convert square feet to square meters (sq ft to sq m) accurately for real estate, floor plans, and construction.",
    keywords: ["square feet to square meter", "sq ft to sq m", "sqft to sqm"],
    isPopular: true,
    unitIds: AREA_UNITS,
    defaultFrom: "sqft",
    defaultTo: "sqm",
    formulaSummary: "m² = sq ft × 0.09290304",
    howToUse: [
      "Enter the area in square feet.",
      "View the exact square meter area immediately.",
    ],
    examples: [
      { input: 1200, fromUnit: "sqft", toUnit: "sqm", explanation: "1,200 sq ft equals 111.483648 m²." },
    ],
    relatedSlugs: ["square-meter-to-square-feet", "square-yard-to-square-feet", "acre-to-square-feet", "area-converter"],
    faqs: [
      { question: "How many square meters is 1,000 sq ft?", answer: "1,000 sq ft equals 92.90304 square meters." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 100, end: 3000, step: 100 },
  },
  {
    id: "square-meter-to-square-feet",
    slug: "square-meter-to-square-feet",
    name: "Square Meter to Square Feet Converter",
    shortTitle: "Sq M to Sq Ft",
    category: "area-land",
    icon: "Map",
    description:
      "Convert square meters (m²) to square feet (sq ft) using 1 m² ≈ 10.76391042 sq ft.",
    seoTitle: "Square Meter to Square Feet Converter (m² to sq ft)",
    seoDescription:
      "Convert square meters to square feet (sq m to sq ft) instantly. 1 m² ≈ 10.76391 sq ft.",
    keywords: ["square meter to square feet", "sq m to sq ft", "sqm to sqft"],
    unitIds: AREA_UNITS,
    defaultFrom: "sqm",
    defaultTo: "sqft",
    formulaSummary: "sq ft = m² ÷ 0.09290304 (≈ m² × 10.76391042)",
    howToUse: [
      "Enter the area in square meters.",
      "View the equivalent in square feet.",
    ],
    examples: [
      { input: 100, fromUnit: "sqm", toUnit: "sqft", explanation: "100 m² equals 1,076.391042 sq ft." },
    ],
    relatedSlugs: ["square-feet-to-square-meter", "acre-to-square-feet", "area-converter"],
    faqs: [
      { question: "How many square feet is 1 square meter?", answer: "1 square meter equals approximately 10.76391 square feet." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 10, end: 300, step: 10 },
  },
  {
    id: "acre-to-hectare",
    slug: "acre-to-hectare",
    name: "Acre to Hectare Converter",
    shortTitle: "Acres to Hectares",
    category: "area-land",
    icon: "Map",
    description:
      "Convert acres to hectares (ha) using 1 acre = 0.40468564224 hectares.",
    seoTitle: "Acre to Hectare Converter (acre to ha) – Land & Agriculture",
    seoDescription:
      "Convert acres to hectares instantly. 1 acre = 0.40468564 ha. Includes agriculture and real estate conversion table.",
    keywords: ["acre to hectare", "acres to hectares", "acre to ha"],
    unitIds: AREA_UNITS,
    defaultFrom: "acre",
    defaultTo: "ha",
    formulaSummary: "ha = acre × 0.40468564224",
    howToUse: [
      "Enter the land area in acres.",
      "Get the hectare value immediately.",
    ],
    examples: [
      { input: 5, fromUnit: "acre", toUnit: "ha", explanation: "5 acres equals 2.023428 hectares." },
    ],
    relatedSlugs: ["hectare-to-acre", "acre-to-square-feet", "guntha-to-acre", "area-converter"],
    faqs: [
      { question: "How many hectares is 1 acre?", answer: "1 international acre equals 0.40468564224 hectares." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 1, end: 50, step: 1 },
  },
  {
    id: "hectare-to-acre",
    slug: "hectare-to-acre",
    name: "Hectare to Acre Converter",
    shortTitle: "Hectares to Acres",
    category: "area-land",
    icon: "Map",
    description:
      "Convert hectares (ha) to acres using 1 hectare = 2.4710538147 acres.",
    seoTitle: "Hectare to Acre Converter (ha to acre) – Exact Land Tool",
    seoDescription:
      "Convert hectares to acres instantly. 1 hectare = 10,000 m² ≈ 2.47105 acres.",
    keywords: ["hectare to acre", "hectares to acres", "ha to acre"],
    unitIds: AREA_UNITS,
    defaultFrom: "ha",
    defaultTo: "acre",
    formulaSummary: "acre = ha × (10,000 ÷ 4,046.8564224) ≈ ha × 2.47105381",
    howToUse: [
      "Enter the area in hectares.",
      "See the equivalent in acres.",
    ],
    examples: [
      { input: 1, fromUnit: "ha", toUnit: "acre", explanation: "1 hectare equals 2.471054 acres." },
    ],
    relatedSlugs: ["acre-to-hectare", "acre-to-square-feet", "area-converter"],
    faqs: [
      { question: "How many acres are in 1 hectare?", answer: "1 hectare equals approximately 2.47105381 acres." },
    ],
    references: [BIPM_REF, NIST_REF],
    tableDefaults: { start: 1, end: 50, step: 1 },
  },
  {
    id: "acre-to-square-feet",
    slug: "acre-to-square-feet",
    name: "Acre to Square Feet Converter",
    shortTitle: "Acres to Sq Ft",
    category: "area-land",
    icon: "Map",
    description:
      "Convert acres to square feet (sq ft) using the exact standard 1 acre = 43,560 sq ft.",
    seoTitle: "Acre to Square Feet Converter (acre to sq ft) – Exact 43,560",
    seoDescription:
      "Convert acres to square feet instantly. 1 acre = 43,560 sq ft exactly. Supports Indian and international number formatting.",
    keywords: ["acre to square feet", "acres to sq ft", "1 acre in sq ft"],
    isPopular: true,
    unitIds: AREA_UNITS,
    defaultFrom: "acre",
    defaultTo: "sqft",
    formulaSummary: "sq ft = acre × 43,560",
    howToUse: [
      "Enter the land area in acres (e.g., 0.25, 0.5, 1, 2).",
      "View the exact area in square feet.",
    ],
    examples: [
      { input: 1, fromUnit: "acre", toUnit: "sqft", explanation: "1 acre = 43,560 sq ft exactly." },
      { input: 0.5, fromUnit: "acre", toUnit: "sqft", explanation: "Half an acre = 21,780 sq ft." },
    ],
    relatedSlugs: ["square-feet-to-square-meter", "cent-to-square-feet", "guntha-to-acre", "acre-to-hectare"],
    faqs: [
      { question: "How many square feet is 1 acre?", answer: "1 acre is exactly 43,560 square feet." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 0.5, end: 10, step: 0.5 },
  },
  {
    id: "square-yard-to-square-feet",
    slug: "square-yard-to-square-feet",
    name: "Square Yard to Square Feet Converter",
    shortTitle: "Sq Yd to Sq Ft",
    category: "area-land",
    icon: "Map",
    description:
      "Convert square yards (sq yd / gaj) to square feet (sq ft) using 1 sq yd = 9 sq ft.",
    seoTitle: "Square Yard to Square Feet Converter (sq yd / Gaj to sq ft)",
    seoDescription:
      "Convert square yards (gaj) to square feet instantly. 1 sq yd = 9 sq ft exactly.",
    keywords: ["square yard to square feet", "sq yd to sq ft", "gaj to sq ft"],
    unitIds: AREA_UNITS,
    defaultFrom: "sqyd",
    defaultTo: "sqft",
    formulaSummary: "sq ft = sq yd × 9",
    howToUse: [
      "Enter the area in square yards.",
      "The square feet result updates immediately.",
    ],
    examples: [
      { input: 100, fromUnit: "sqyd", toUnit: "sqft", explanation: "A 100 sq yd (100 gaj) plot equals 900 sq ft." },
    ],
    relatedSlugs: ["square-feet-to-square-meter", "acre-to-square-feet", "cent-to-square-feet", "area-converter"],
    faqs: [
      { question: "How many square feet is 1 square yard?", answer: "1 square yard equals 9 square feet (3 ft × 3 ft)." },
    ],
    references: [NIST_REF],
    tableDefaults: { start: 50, end: 500, step: 50 },
  },
  {
    id: "cent-to-square-feet",
    slug: "cent-to-square-feet",
    name: "Cent to Square Feet Converter",
    shortTitle: "Cent to Sq Ft",
    category: "area-land",
    icon: "Map",
    description:
      "Convert Cent to square feet (sq ft) for South Indian land records (Kerala, Tamil Nadu, AP, Karnataka). 1 Cent = 1/100 Acre = 435.6 sq ft.",
    seoTitle: "Cent to Square Feet Converter (1 Cent = 435.6 sq ft)",
    seoDescription:
      "Convert Cent to square feet, square meters, and acres. Standard South Indian definition: 1 Cent = 435.6 sq ft, with configurable local presets.",
    keywords: ["cent to square feet", "1 cent in sq ft", "cent to sqft"],
    isPopular: true,
    unitIds: AREA_UNITS,
    defaultFrom: "cent",
    defaultTo: "sqft",
    formulaSummary: "sq ft = Cent × 435.6 (100 Cents = 1 Acre)",
    howToUse: [
      "Enter the land measurement in Cents.",
      "Optionally select the regional preset (435.6 sq ft standard or 436 sq ft rounded).",
      "Read the result in square feet, square meters, or acres.",
    ],
    examples: [
      { input: 5, fromUnit: "cent", toUnit: "sqft", explanation: "5 Cents equals 2,178 sq ft (standard 435.6 sq ft/cent)." },
    ],
    relatedSlugs: ["acre-to-square-feet", "guntha-to-acre", "ankanam-to-square-feet", "area-converter"],
    faqs: [
      { question: "Where is Cent used?", answer: "Cent is widely used in Kerala, Tamil Nadu, Andhra Pradesh, Telangana, and parts of Karnataka. 100 Cents = 1 Acre (43,560 sq ft)." },
    ],
    references: [{ name: "Indian State Revenue Standards", detail: "1 Cent = 1/100 Acre = 435.6 sq ft" }],
    tableDefaults: { start: 1, end: 50, step: 1 },
  },
  {
    id: "guntha-to-acre",
    slug: "guntha-to-acre",
    name: "Guntha to Acre Converter",
    shortTitle: "Guntha to Acre",
    category: "area-land",
    icon: "Map",
    description:
      "Convert Guntha (Gunta) to acres, square feet, and square meters. Standard definition: 40 Gunthas = 1 Acre (1 Guntha = 1,089 sq ft).",
    seoTitle: "Guntha to Acre Converter (40 Guntha = 1 Acre)",
    seoDescription:
      "Convert Guntha (Gunta) to acres and square feet for Maharashtra, Karnataka, Gujarat, AP & Telangana land records. Configurable presets included.",
    keywords: ["guntha to acre", "gunta to acre", "guntha to sq ft"],
    isPopular: true,
    unitIds: AREA_UNITS,
    defaultFrom: "guntha",
    defaultTo: "acre",
    formulaSummary: "Acre = Guntha ÷ 40 (1 Guntha = 1,089 sq ft)",
    howToUse: [
      "Enter the area in Gunthas.",
      "Choose the standard 1,089 sq ft definition or 100 m² metric approximation if applicable.",
    ],
    examples: [
      { input: 40, fromUnit: "guntha", toUnit: "acre", explanation: "40 Gunthas equals 1 Acre (43,560 sq ft)." },
      { input: 1, fromUnit: "guntha", toUnit: "sqft", explanation: "1 Guntha equals 1,089 sq ft (33 ft × 33 ft)." },
    ],
    relatedSlugs: ["acre-to-square-feet", "cent-to-square-feet", "ankanam-to-square-feet", "area-converter"],
    faqs: [
      { question: "How many Gunthas make 1 Acre?", answer: "By standard revenue survey definition in Maharashtra, Karnataka, and Gujarat, 40 Gunthas equal 1 Acre." },
    ],
    references: [{ name: "Indian Land Revenue Measurement", detail: "1 Guntha = 1,089 sq ft = 1/40 Acre" }],
    tableDefaults: { start: 1, end: 40, step: 1 },
  },
  {
    id: "ankanam-to-square-feet",
    slug: "ankanam-to-square-feet",
    name: "Ankanam to Square Feet Converter",
    shortTitle: "Ankanam to Sq Ft",
    category: "area-land",
    icon: "Map",
    description:
      "Convert Ankanam to square feet (sq ft) for Andhra Pradesh & Telangana land measurements, with configurable 72 sq ft and 36 sq ft regional presets.",
    seoTitle: "Ankanam to Square Feet Converter (72 sq ft & 36 sq ft Presets)",
    seoDescription:
      "Convert Ankanam to square feet, cents, and square yards. Supports both standard 72 sq ft and Nellore 36 sq ft regional definitions.",
    keywords: ["ankanam to square feet", "1 ankanam in sq ft", "ankanam converter"],
    unitIds: AREA_UNITS,
    defaultFrom: "ankanam",
    defaultTo: "sqft",
    formulaSummary: "sq ft = Ankanam × 72 (or × 36 in Nellore variant)",
    howToUse: [
      "Enter the number of Ankanams.",
      "Select the regional preset (72 sq ft standard AP/Telangana or 36 sq ft Nellore variant).",
    ],
    examples: [
      { input: 10, fromUnit: "ankanam", toUnit: "sqft", explanation: "10 Ankanams equals 720 sq ft under the standard 72 sq ft definition." },
    ],
    relatedSlugs: ["cent-to-square-feet", "guntha-to-acre", "square-feet-to-square-meter", "area-converter"],
    faqs: [
      { question: "Why does Ankanam vary by region?", answer: "Across most of Andhra Pradesh and Telangana, 1 Ankanam is 72 sq ft (8 sq yd). In parts of Nellore and coastal regions, 1 Ankanam is 36 sq ft. Use the preset selector to match your district." },
    ],
    references: [{ name: "AP & Telangana Regional Land Units", detail: "1 Ankanam = 72 sq ft (standard) or 36 sq ft (Nellore)" }],
    tableDefaults: { start: 1, end: 50, step: 1 },
  },
];
