/** Layout width at and above 640 px. Narrower containers lay out at their own width, down to MIN_WIDTH. */
export const WIDTH = 640;
export const MIN_WIDTH = 320;
export const COLUMNS_HEIGHT = 270;

export interface ChartValueFormat {
  /** Written after every number: "ms", "MB", "%", "s", "kbps". */
  unit?: string;
  /** Formats the number before the unit goes on. */
  format?: (value: number) => string;
}

export function formatValue(
  value: number,
  { unit, format }: ChartValueFormat,
  digits = 1
): string {
  const text = format
    ? format(value)
    : value.toLocaleString("en-US", {
        maximumFractionDigits: Math.min(20, digits)
      });
  if (!unit) return text;
  return unit === "%" ? `${text}%` : `${text} ${unit}`;
}

/** A finite value at zero or above. Anything else is left out of the chart. */
export function cleanValue(value: number): number | undefined {
  return Number.isFinite(value) ? Math.max(0, value) : undefined;
}

const round = (n: number) => Number(n.toPrecision(12));

export interface Scale {
  max: number;
  step: number;
}

/** A round top and step giving four to six ticks, so an axis reads 0, 50, 100 rather than 56.25. */
export function niceScale(top: number): Scale {
  if (!(top > 0) || !Number.isFinite(top)) return { max: 1, step: 1 };
  const raw = top / 5;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const step = round(
    [1, 2, 2.5, 5, 10].map((m) => m * magnitude).find((s) => s >= raw) ??
      10 * magnitude
  );
  return { max: round(Math.ceil(top / step - 1e-9) * step), step };
}

export function ticks({ max, step }: Scale): number[] {
  return Array.from({ length: Math.round(max / step) + 1 }, (_, i) =>
    round(i * step)
  );
}

/** Decimals a tick needs so no two read the same: 0.25 needs two, 20 needs none. */
export function stepDecimals(step: number): number {
  const exponent = Math.floor(Math.log10(step) + 1e-9);
  const mantissa = Math.round((step / 10 ** exponent) * 100) / 100;
  return Math.max(0, -exponent + (mantissa === 2.5 ? 1 : 0));
}

export const valueDigits = (scale: Scale) =>
  Math.max(1, stepDecimals(scale.step));

// Rough advance width, enough to keep labels inside the drawing.
export const textWidth = (text: string, size = 13) =>
  text.length * size * 0.585;

export const charsThatFit = (width: number, size = 13) =>
  Math.max(1, Math.floor(width / (size * 0.585)));

export function truncate(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text;
  return `${text.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`;
}

/** Breaks a label into at most `lines` lines of `maxChars`, with an ellipsis on the last if it still doesn't fit. */
export function wrapLabel(text: string, maxChars: number, lines = 2): string[] {
  const out: string[] = [];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const last = out.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= maxChars)
      out[out.length - 1] = `${last} ${word}`;
    else out.push(word);
  }
  const kept = out.slice(0, lines);
  if (out.length > lines)
    kept[lines - 1] = `${kept[lines - 1]} ${out.slice(lines).join(" ")}`;
  return kept.map((line) => truncate(line, maxChars));
}

export const PLACEHOLDER_TEXT = "Example data, not measured yet";
