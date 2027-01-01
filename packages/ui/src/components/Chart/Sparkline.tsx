import { formatValue, PLACEHOLDER_TEXT } from "./chartScale";
import type { ChartValueFormat } from "./chartScale";

export interface SparklineProps extends ChartValueFormat {
  /** Oldest first. Values that aren't finite are left out, and the rest are capped at ±1e300. */
  values: number[];
  /** Read out before the values, as in "Memory over a week". */
  label: string;
  width?: number;
  height?: number;
  /** Fills under the line. */
  area?: boolean;
  /** Starts the accessible name with "Example data, not measured yet". */
  placeholder?: boolean;
  className?: string;
}

const PAD = 3;
const LIMIT = 1e300;

function range(values: number[]): [number, number] {
  let low = Infinity;
  let high = -Infinity;
  for (const v of values) {
    if (v < low) low = v;
    if (v > high) high = v;
  }
  return [low, high];
}

function digitsToTell(values: number[]): number {
  const sorted = [...new Set(values)].sort((a, b) => a - b);
  let gap = Infinity;
  for (let i = 1; i < sorted.length; i++)
    gap = Math.min(gap, sorted[i] - sorted[i - 1]);
  if (!Number.isFinite(gap) || gap <= 0) return 1;
  return Math.min(12, Math.max(1, Math.ceil(-Math.log10(gap))));
}

/** A small line with no axes, for a trend beside a number. The line is grey and the last point is in the accent. */
export function Sparkline({
  values: given,
  label,
  width = 120,
  height = 32,
  area = false,
  placeholder = false,
  unit,
  format,
  className
}: SparklineProps) {
  const values = given
    .filter(Number.isFinite)
    .map((v) => Math.max(-LIMIT, Math.min(LIMIT, v)));
  const digits = digitsToTell(values);
  const said = values.length
    ? `${label}: ${values.map((v) => formatValue(v, { unit, format }, digits)).join(", ")}`
    : `${label}: no data`;
  const name = placeholder ? `${PLACEHOLDER_TEXT}. ${said}` : said;
  const [low, high] = range(values);
  const x = (i: number) =>
    values.length > 1
      ? PAD + (i / (values.length - 1)) * (width - PAD * 2)
      : width / 2;
  const y = (v: number) =>
    high === low
      ? height / 2
      : height - PAD - ((v - low) / (high - low)) * (height - PAD * 2);
  const points = values.map((v, i) => `${x(i).toFixed(2)},${y(v).toFixed(2)}`);
  const last = values.length - 1;
  return (
    <svg
      role="img"
      aria-label={name}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
    >
      <title>{name}</title>
      {placeholder && (
        <rect
          x={0.5}
          y={0.5}
          width={width - 1}
          height={height - 1}
          rx={4}
          fill="none"
          strokeDasharray="3 3"
          className="stroke-(--gryt-chart-placeholder)"
        />
      )}
      {area && points.length > 1 && (
        <path
          d={`M${points.join("L")}L${x(last).toFixed(2)},${height}L${x(0).toFixed(2)},${height}Z`}
          className="fill-gryt-muted opacity-15"
        />
      )}
      {points.length > 1 && (
        <polyline
          points={points.join(" ")}
          fill="none"
          strokeWidth={1.5}
          strokeLinejoin="round"
          strokeLinecap="round"
          className="stroke-gryt-muted"
        />
      )}
      {last >= 0 && (
        <circle
          cx={x(last)}
          cy={y(values[last])}
          r={2.5}
          className="fill-(--gryt-chart-accent)"
        />
      )}
    </svg>
  );
}
