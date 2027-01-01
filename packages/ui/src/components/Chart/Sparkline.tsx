import { formatValue } from "./chartScale";
import type { ChartValueFormat } from "./chartScale";

export interface SparklineProps extends ChartValueFormat {
  /** Oldest first. Values that aren't finite are left out. */
  values: number[];
  /** Read out before the values, as in "Memory over a week". */
  label: string;
  width?: number;
  height?: number;
  /** Fills under the line. */
  area?: boolean;
  className?: string;
}

const PAD = 3;

/** A small line with no axes, for a trend beside a number. The line is grey and the last point is in the accent. */
export function Sparkline({
  values: given,
  label,
  width = 120,
  height = 32,
  area = false,
  unit,
  format,
  className
}: SparklineProps) {
  const values = given.filter(Number.isFinite);
  const name = values.length
    ? `${label}: ${values.map((v) => formatValue(v, { unit, format })).join(", ")}`
    : label;
  const low = Math.min(...values);
  const high = Math.max(...values);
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
