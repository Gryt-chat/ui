export const WIDTH = 640;

export interface ChartValueFormat {
  /** Written after every number: "ms", "MB", "%", "s", "kbps". */
  unit?: string;
  /** Formats the number before the unit goes on. */
  format?: (value: number) => string;
}

export function formatValue(
  value: number,
  { unit, format }: ChartValueFormat
): string {
  const text = format
    ? format(value)
    : value.toLocaleString("en-US", { maximumFractionDigits: 1 });
  if (!unit) return text;
  return unit === "%" ? `${text}%` : `${text} ${unit}`;
}

/** A round top and step for four or five ticks, so an axis reads 0, 50, 100 rather than 56.25. */
export function niceScale(top: number): { max: number; step: number } {
  if (!(top > 0)) return { max: 1, step: 1 };
  const raw = top / 5;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const step =
    [1, 2, 2.5, 5, 10].map((m) => m * magnitude).find((s) => s >= raw) ??
    10 * magnitude;
  return { max: Math.ceil(top / step - 1e-9) * step, step };
}

export function ticks({ max, step }: { max: number; step: number }): number[] {
  return Array.from(
    { length: Math.round(max / step) + 1 },
    (_, i) => Math.round(i * step * 1e6) / 1e6
  );
}

// Rough advance width for 13px text, enough to keep a value label inside the drawing.
export const textWidth = (text: string) => text.length * 7.6;

export const PLACEHOLDER_TEXT = "Example data, not measured yet";
