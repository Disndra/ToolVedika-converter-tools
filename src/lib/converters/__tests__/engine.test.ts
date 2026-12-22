import { describe, expect, it } from "vitest";
import {
  convertValue,
  formatIndianNumber,
  formatNumber,
  generateConversionTable,
  tableToCsv,
} from "../engine";
import { ALL_CONVERTERS } from "../registry";
import { UNITS } from "../units";

describe("ToolVedika Converter Registry", () => {
  it("contains exactly 60 unique converters", () => {
    expect(ALL_CONVERTERS.length).toBe(60);
    const slugs = new Set(ALL_CONVERTERS.map((c) => c.slug));
    const ids = new Set(ALL_CONVERTERS.map((c) => c.id));
    expect(slugs.size).toBe(60);
    expect(ids.size).toBe(60);
  });

  it("every converter has valid defaultFrom, defaultTo, and unitIds", () => {
    for (const c of ALL_CONVERTERS) {
      expect(c.unitIds).toContain(c.defaultFrom);
      expect(c.unitIds).toContain(c.defaultTo);
      expect(UNITS[c.defaultFrom]).toBeDefined();
      expect(UNITS[c.defaultTo]).toBeDefined();
      const res = convertValue(1, c.defaultFrom, c.defaultTo);
      expect(res.ok).toBe(true);
      expect(res.value).not.toBeNull();
    }
  });
});

describe("Authoritative Known Conversions", () => {
  it("1 inch = 2.54 centimeters", () => {
    const res = convertValue(1, "in", "cm");
    expect(res.ok).toBe(true);
    expect(res.value).toBeCloseTo(2.54, 10);
  });

  it("1 foot = 0.3048 meters", () => {
    const res = convertValue(1, "ft", "m");
    expect(res.ok).toBe(true);
    expect(res.value).toBeCloseTo(0.3048, 10);
  });

  it("1 mile = 1.609344 kilometers", () => {
    const res = convertValue(1, "mi", "km");
    expect(res.ok).toBe(true);
    expect(res.value).toBeCloseTo(1.609344, 10);
  });

  it("0 Celsius = 32 Fahrenheit", () => {
    const res = convertValue(0, "C", "F");
    expect(res.ok).toBe(true);
    expect(res.value).toBeCloseTo(32, 10);
  });

  it("100 Celsius = 212 Fahrenheit", () => {
    const res = convertValue(100, "C", "F");
    expect(res.ok).toBe(true);
    expect(res.value).toBeCloseTo(212, 10);
  });

  it("1 acre = 43,560 square feet", () => {
    const res = convertValue(1, "acre", "sqft");
    expect(res.ok).toBe(true);
    expect(res.value).toBeCloseTo(43560, 8);
  });

  it("1 GB = 1,000 MB (decimal SI)", () => {
    const res = convertValue(1, "GB", "MB");
    expect(res.ok).toBe(true);
    expect(res.value).toBeCloseTo(1000, 10);
  });

  it("1 GiB = 1,024 MiB (binary IEC)", () => {
    const res = convertValue(1, "GiB", "MiB");
    expect(res.ok).toBe(true);
    expect(res.value).toBeCloseTo(1024, 10);
  });

  it("1 US gallon = 3.785411784 liters", () => {
    const res = convertValue(1, "gal_us", "L");
    expect(res.ok).toBe(true);
    expect(res.value).toBeCloseTo(3.785411784, 9);
  });

  it("1 UK Imperial gallon = 4.54609 liters", () => {
    const res = convertValue(1, "gal_uk", "L");
    expect(res.ok).toBe(true);
    expect(res.value).toBeCloseTo(4.54609, 9);
  });

  it("regional Indian land units: Cent, Guntha, Ankanam", () => {
    expect(convertValue(1, "cent", "sqft").value).toBeCloseTo(435.6, 8);
    expect(convertValue(40, "guntha", "acre").value).toBeCloseTo(1, 8);
    expect(convertValue(1, "ankanam", "sqft").value).toBeCloseTo(72, 8);

    // Configurable regional preset: 36 sq ft Nellore Ankanam
    const customAnkanam = convertValue(1, "ankanam", "sqft", {
      customFactors: { ankanam: 36 * 0.3048 * 0.3048 },
    });
    expect(customAnkanam.value).toBeCloseTo(36, 8);
  });

  it("fuel economy reciprocal: 10 km/L = 10 L/100km", () => {
    const res = convertValue(10, "km_l", "l_100km");
    expect(res.ok).toBe(true);
    expect(res.value).toBeCloseTo(10, 8);
  });

  it("power: mechanical hp vs metric PS", () => {
    expect(convertValue(1, "hp_mech", "W").value).toBeCloseTo(745.69987, 4);
    expect(convertValue(1, "hp_metric", "W").value).toBeCloseTo(735.49875, 5);
  });
});

describe("Edge Cases, Precision & Error Handling", () => {
  it("handles empty and invalid inputs gracefully", () => {
    expect(convertValue("", "m", "ft").ok).toBe(false);
    expect(convertValue("   ", "m", "ft").ok).toBe(false);
    expect(convertValue("abc", "m", "ft").ok).toBe(false);
    expect(convertValue(Infinity, "m", "ft").ok).toBe(false);
    expect(convertValue(NaN, "m", "ft").ok).toBe(false);
  });

  it("handles zero, negative, decimal, and scientific notation", () => {
    expect(convertValue(0, "m", "ft").value).toBe(0);
    expect(convertValue(-40, "C", "F").value).toBeCloseTo(-40, 10);
    expect(convertValue(2.5, "km", "m").value).toBeCloseTo(2500, 10);
    expect(convertValue("1.5e3", "m", "km").value).toBeCloseTo(1.5, 10);
  });

  it("rejects temperatures below absolute zero", () => {
    expect(convertValue(-274, "C", "K").ok).toBe(false);
    expect(convertValue(-1, "K", "C").ok).toBe(false);
    expect(convertValue(-460, "F", "C").ok).toBe(false);
  });

  it("rejects zero or negative fuel economy", () => {
    expect(convertValue(0, "l_100km", "mpg_us").ok).toBe(false);
    expect(convertValue(-5, "mpg_us", "l_100km").ok).toBe(false);
  });

  it("round-trip conversions preserve accuracy", () => {
    const forward = convertValue(123.456, "kg", "lb");
    expect(forward.ok).toBe(true);
    const back = convertValue(forward.value!, "lb", "kg");
    expect(back.ok).toBe(true);
    expect(back.value).toBeCloseTo(123.456, 10);
  });

  it("formats numbers with precision and Indian numbering", () => {
    expect(formatNumber(3.14159265, 2)).toBe("3.14");
    expect(formatNumber(1234567.5, 2)).toBe("1,234,567.5");
    expect(formatIndianNumber(100000, 2)).toBe("1,00,000");
  });
});

describe("Conversion Table & CSV Generator", () => {
  it("generates a valid table and CSV output", () => {
    const table = generateConversionTable(1, 5, 1, "kg", "lb", { precision: 2 });
    expect(table.ok).toBe(true);
    expect(table.rows).toHaveLength(5);
    expect(table.rows[0].input).toBe(1);
    expect(table.rows[0].output).toBeCloseTo(2.20462262, 5);

    const csv = tableToCsv(table.rows, "Kilogram (kg)", "Pound (lb)");
    expect(csv).toContain('"Kilogram (kg)","Pound (lb)"');
    expect(csv.split("\n")).toHaveLength(6);
  });

  it("enforces row limit and invalid step/range validation", () => {
    expect(generateConversionTable(1, 10, 0, "m", "ft").ok).toBe(false);
    expect(generateConversionTable(10, 1, 1, "m", "ft").ok).toBe(false);
    expect(generateConversionTable(1, 1000, 1, "m", "ft").ok).toBe(false);
  });
});
