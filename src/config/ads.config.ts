export type AdPlacement =
  | "heroBelow"
  | "midContent"
  | "toolBelow"
  | "sidebar"
  | "footerAbove";

export const adsConfig = {
  client:
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-8232118766864640",
  enabled: process.env.NEXT_PUBLIC_ADS_ENABLED === "true",
  slots: {
    heroBelow: process.env.NEXT_PUBLIC_AD_SLOT_HERO_BELOW || "",
    midContent: process.env.NEXT_PUBLIC_AD_SLOT_MID_CONTENT || "",
    toolBelow: process.env.NEXT_PUBLIC_AD_SLOT_TOOL_BELOW || "",
    sidebar: process.env.NEXT_PUBLIC_AD_SLOT_SIDEBAR || "",
    footerAbove: process.env.NEXT_PUBLIC_AD_SLOT_FOOTER_ABOVE || "",
  } satisfies Record<AdPlacement, string>,
} as const;

export function getAdSlotId(placement: AdPlacement): string | null {
  if (!adsConfig.enabled) return null;
  const slot = adsConfig.slots[placement]?.trim();
  return slot ? slot : null;
}
