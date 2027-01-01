/** Layout width at and above 640 px. Narrower containers lay out at their own width, down to MIN_WIDTH. */
export const WIDTH = 640;
export const MIN_WIDTH = 320;
export const COLUMNS_HEIGHT = 270;

// Dark steps as fallbacks, so a chart still draws on a page without theme.css.
export const OTHER_COLOR = "var(--gryt-neutral-10, #74777f)";
const SLOT_FALLBACKS = ["#938cf4", "#e26c5f", "#1b92c2", "#c6952c", "#c96598"];

/** Series colours go in this fixed order, never cycled. Past the last slot it's the "other" grey. */
export function chartColor(slot: number): string {
  return slot < SLOT_FALLBACKS.length
    ? `var(--gryt-chart-${slot + 1}, ${SLOT_FALLBACKS[slot]})`
    : OTHER_COLOR;
}

export const CHART_SLOTS = SLOT_FALLBACKS.length;

export interface ChartValueFormat {
  /** Written after every number: "ms", "MB", "%", "s", "kbps". */
  unit?: string;
  /** Formats the number before the unit goes on. */
  format?: (value: number) => string;
}

function numberText(value: number, places: number): string {
  const smallest = 10 ** -places;
  const write = (n: number) =>
    n
      .toLocaleString("en-US", { maximumFractionDigits: places })
      .replace("-", "\u2212");
  if (value === 0 || Math.abs(value) >= smallest / 2) return write(value);
  return `${value < 0 ? ">\u2212" : "<"}${write(smallest)}`;
}

export function formatValue(
  value: number,
  { unit, format }: ChartValueFormat,
  digits = 1
): string {
  const text = format ? format(value) : numberText(value, Math.min(20, digits));
  if (!unit) return text;
  return unit === "%" ? `${text}%` : `${text} ${unit}`;
}

export const LIMIT = 1e300;

/** A finite value at zero or above, capped at 1e300 so the scale can't overflow. Anything else is left out. */
export function cleanValue(value: number): number | undefined {
  return Number.isFinite(value)
    ? Math.min(LIMIT, Math.max(0, value))
    : undefined;
}

const round = (n: number) => Number(n.toPrecision(12));

export interface Scale {
  max: number;
  step: number;
}

/** A round top and step giving four to six ticks, so an axis reads 0, 50, 100 rather than 56.25. */
export function niceScale(top: number): Scale {
  if (!(top >= 1e-300) || !(top <= LIMIT)) return { max: 1, step: 1 };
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

/** Tick labels, dropping a custom format that would write two ticks the same. */
export function tickLabels(
  scale: Scale,
  { unit, format }: ChartValueFormat
): string[] {
  const digits = stepDecimals(scale.step);
  const all = ticks(scale);
  const formatted = all.map((t) => formatValue(t, { unit, format }, digits));
  return new Set(formatted).size === formatted.length
    ? formatted
    : all.map((t) => formatValue(t, { unit }, digits));
}

/** Where a column plot starts, after the widest tick label. */
export function columnsLeft(scale: Scale, value: ChartValueFormat): number {
  return Math.max(
    40,
    ...tickLabels(scale, value).map((text) => textWidth(text, 12) + 12)
  );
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

export const LEGEND_ROW = 22;

/** Legend items in rows from `left`, wrapping when the next one would run past `width`. */
export function legendLayout(labels: string[], left: number, width: number) {
  const maxChars = charsThatFit(width - left - 24);
  let x = left;
  let row = 0;
  return labels.map((label) => {
    const text = truncate(label, maxChars);
    const size = 24 + textWidth(text);
    if (x > left && x + size - 6 > width) {
      row += 1;
      x = left;
    }
    const at = { text, x, row };
    x += size;
    return at;
  });
}

/** Height a legend takes above a chart, one row being 24. */
export function legendHeight(labels: string[], left: number, width: number) {
  const rows = Math.max(
    0,
    ...legendLayout(labels, left, width).map((at) => at.row)
  );
  return 24 + rows * LEGEND_ROW;
}

/** Moves label centres apart by at least `gap`, less when crowded, keeping them between top and bottom. */
export function spreadLabels(
  ys: number[],
  top: number,
  bottom: number,
  gap: number
): number[] {
  const step =
    ys.length > 1 ? Math.min(gap, (bottom - top) / (ys.length - 1)) : gap;
  const order = ys.map((y, i) => ({ y, i })).sort((a, b) => a.y - b.y);
  const out = [...ys];
  let last = -Infinity;
  for (const { y, i } of order) {
    out[i] = Math.max(y, last + step);
    last = out[i];
  }
  const overflow = last - bottom;
  if (overflow > 0)
    order.forEach(({ i }, rank) => {
      out[i] = Math.max(top + rank * step, out[i] - overflow);
    });
  return out;
}

export const PLACEHOLDER_TEXT = "Example data, not measured yet";
