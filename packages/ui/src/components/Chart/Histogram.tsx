"use client";

import { ChartFrame } from "./chartParts";
import type { ChartFrameProps } from "./chartParts";
import { ColumnGrid } from "./Columns";
import {
  charsThatFit,
  columnsLeft,
  COLUMNS_HEIGHT,
  formatValue,
  LIMIT,
  niceScale,
  stepDecimals,
  textWidth,
  truncate
} from "./chartScale";
import type { ChartValueFormat } from "./chartScale";
import { useChartWidth } from "./useChartWidth";

export interface HistogramMark {
  value: number;
  /** Short, like "median" or "p95". */
  label: string;
}

export interface HistogramProps extends ChartFrameProps, ChartValueFormat {
  /** Values that aren't finite are left out, and the rest are capped at ±1e300. */
  values: readonly number[];
  /** About how many bars. The width is rounded to a nice step, so the count can be a little off. */
  bins?: number;
  /** Bars whose range overlaps this one are drawn in the accent and the rest in grey. */
  highlight?: readonly [from: number, to: number];
  /** Dashed lines at given values, named at the top. */
  marks?: readonly HistogramMark[];
}

interface Bin {
  from: number;
  to: number;
  count: number;
}

const MAX_BINS = 200;
const SEAM = 1;

function binValues(
  values: number[],
  target: number
): { bins: Bin[]; step: number } {
  if (!values.length) return { bins: [], step: 1 };
  let low = Infinity;
  let high = -Infinity;
  for (const v of values) {
    if (v < low) low = v;
    if (v > high) high = v;
  }
  const range = high - low;
  let step = niceScale(Math.min(LIMIT, (range * 5) / target)).step;
  if (!range || !Number.isFinite(range))
    step = niceScale(Math.abs(high) || 1).step;
  const start = Math.floor(low / step) * step;
  const count = Math.max(1, Math.floor((high - start) / step) + 1);
  const bins = Array.from({ length: count }, (_, i) => ({
    from: start + i * step,
    to: start + (i + 1) * step,
    count: 0
  }));
  for (const v of values)
    bins[Math.min(count - 1, Math.floor((v - start) / step))].count += 1;
  return { bins, step };
}

/** How many values fall in each range, as touching columns. */
export function Histogram({
  values: given,
  bins: target = 12,
  highlight,
  marks = [],
  unit,
  format,
  ...frame
}: HistogramProps) {
  const [frameRef, width] = useChartWidth();
  const value = { unit, format };
  const values = given
    .filter(Number.isFinite)
    .map((v) => Math.max(-LIMIT, Math.min(LIMIT, v)));
  const { bins, step } = binValues(
    values,
    Math.max(1, Math.min(MAX_BINS, Math.round(target) || 12))
  );
  const counts = niceScale(Math.max(0, ...bins.map((bin) => bin.count)));
  const digits = stepDecimals(step);
  const edge = (v: number) => formatValue(v, value, digits);
  const markText = (v: number) =>
    formatValue(
      v,
      value,
      Math.max(digits, Math.min(3, (String(v).split(".")[1] ?? "").length))
    );
  const range = (bin: Bin) =>
    `${formatValue(bin.from, { format }, digits)} to ${edge(bin.to)}`;
  const label = [
    bins.map((bin) => `${range(bin)}: ${String(bin.count)}`).join(", "),
    ...marks
      .filter((mark) => Number.isFinite(mark.value))
      .map((mark) => `${mark.label} ${markText(mark.value)}`)
  ]
    .filter(Boolean)
    .join("; ");

  const left = columnsLeft(counts, {});
  const top = 30;
  const bottom = COLUMNS_HEIGHT - 50;
  const edgeValues = bins.length
    ? [bins[0].from, ...bins.map((bin) => bin.to)]
    : [];
  const widest =
    Math.max(1, ...edgeValues.map((v) => textWidth(edge(v), 12))) + 16;
  const right = Math.max(12, widest / 2);
  const low = bins[0]?.from ?? 0;
  const high = bins.at(-1)?.to ?? 1;
  const x = (v: number) =>
    left + ((v - low) / (high - low)) * (width - left - right);
  const y = (v: number) => bottom - (v / counts.max) * (bottom - top);
  const inHighlight = (bin: Bin) =>
    !highlight ||
    (bin.to > Math.min(...highlight) && bin.from < Math.max(...highlight));
  const every = Math.max(
    1,
    Math.ceil(widest / Math.max(1, x(low + step) - x(low)))
  );
  const shownMarks = marks.filter(
    (mark) =>
      Number.isFinite(mark.value) && mark.value >= low && mark.value <= high
  );
  const markOnLeft = (mark: HistogramMark) => x(mark.value) > width - 130;
  return (
    <ChartFrame
      {...frame}
      frameRef={frameRef}
      width={width}
      height={COLUMNS_HEIGHT}
      label={label}
    >
      <ColumnGrid scale={counts} value={{}} width={width - right + 8} y={y} />
      {bins.map((bin, i) => (
        <rect
          key={i}
          x={x(bin.from) + (i ? SEAM / 2 : 0)}
          y={y(bin.count)}
          width={Math.max(0, x(bin.to) - x(bin.from) - (i ? SEAM : SEAM / 2))}
          height={bottom - y(bin.count)}
          className={
            inHighlight(bin)
              ? "fill-(--gryt-chart-accent)"
              : "fill-(--gryt-chart-muted)"
          }
        >
          <title>{`${range(bin)}: ${String(bin.count)}`}</title>
        </rect>
      ))}
      {edgeValues.map((v, i) =>
        i % every === 0 ? (
          <text
            key={i}
            x={x(v)}
            y={bottom + 18}
            textAnchor="middle"
            className="fill-gryt-muted text-[12px] tabular-nums"
          >
            {edge(v)}
          </text>
        ) : null
      )}
      {shownMarks.map((mark, i) => (
        <g key={i}>
          <title>{`${mark.label}: ${markText(mark.value)}`}</title>
          <line
            x1={x(mark.value)}
            x2={x(mark.value)}
            y1={top - 14}
            y2={bottom}
            className="stroke-gryt-text"
            strokeDasharray="4 3"
            strokeWidth={1.5}
          />
          <text
            x={x(mark.value) + (markOnLeft(mark) ? -4 : 4)}
            y={top - 18 + (i % 2) * 14}
            textAnchor={markOnLeft(mark) ? "end" : "start"}
            className="fill-gryt-text text-[12px]"
          >
            {truncate(
              `${mark.label} ${markText(mark.value)}`,
              charsThatFit(120, 12)
            )}
          </text>
        </g>
      ))}
    </ChartFrame>
  );
}
