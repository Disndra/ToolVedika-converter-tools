const RECENT_KEY = "toolvedika-recent-converters";
const FAVORITES_KEY = "toolvedika-favorite-converters";
const MAX_RECENT = 8;

export function getRecentConverters(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

export function recordRecentConverter(slug: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const current = getRecentConverters().filter((s) => s !== slug);
    const updated = [slug, ...current].slice(0, MAX_RECENT);
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function getFavoriteConverters(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

export function toggleFavoriteConverter(slug: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const current = getFavoriteConverters();
    const exists = current.includes(slug);
    const updated = exists
      ? current.filter((s) => s !== slug)
      : [slug, ...current];
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}
