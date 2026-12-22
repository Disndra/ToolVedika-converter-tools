import React from "react";
import {
  Beaker,
  Clock,
  Compass,
  Cpu,
  Fuel,
  Gauge,
  HardDrive,
  Map,
  Ruler,
  Scale,
  Thermometer,
  Wifi,
  Zap,
} from "lucide-react";

const ICON_MAP = {
  Ruler,
  Scale,
  Thermometer,
  Map,
  Beaker,
  Clock,
  Gauge,
  HardDrive,
  Wifi,
  Zap,
  Compass,
  Fuel,
  Cpu,
} as const;

export type ConverterIconName = keyof typeof ICON_MAP;

export function ConverterIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon =
    ICON_MAP[name as ConverterIconName] ?? Ruler;
  return <Icon className={className} aria-hidden="true" />;
}
