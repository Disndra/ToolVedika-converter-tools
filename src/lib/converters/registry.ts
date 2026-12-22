import { CONVERTERS_PART_1 } from "./registry-part1";
import { CONVERTERS_PART_2 } from "./registry-part2";
import type { ConverterCategoryId, ConverterDefinition } from "./types";

export const ALL_CONVERTERS: ConverterDefinition[] = [
  ...CONVERTERS_PART_1,
  ...CONVERTERS_PART_2,
];

const converterBySlugMap = new Map<string, ConverterDefinition>(
  ALL_CONVERTERS.map((c) => [c.slug, c])
);

export function getConverterBySlug(
  slug: string
): ConverterDefinition | undefined {
  return converterBySlugMap.get(slug);
}

export function getConvertersByCategory(
  category: ConverterCategoryId
): ConverterDefinition[] {
  return ALL_CONVERTERS.filter((c) => c.category === category);
}

export function getPopularConverters(): ConverterDefinition[] {
  return ALL_CONVERTERS.filter((c) => c.isPopular);
}

export function getRelatedConverters(
  converter: ConverterDefinition
): ConverterDefinition[] {
  return converter.relatedSlugs
    .map((slug) => converterBySlugMap.get(slug))
    .filter((item): item is ConverterDefinition => Boolean(item));
}
