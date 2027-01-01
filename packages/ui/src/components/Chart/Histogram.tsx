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
const MARK_ROW = 14;
const MARK_ROWS = 3;

// How many steps v is past start, rounded so 0.3 / 0.1 lands on 3 and not 2.9999.
const stepsFrom = (v: number, start: number, step: number) =>
  Math.floor(Number(((v - start) / step).toPrecision(12)));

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
  const count = Math.max(1, stepsFrom(high, start, step) + 1);
  const bins = Array.from({ length: count }, (_, i) => ({
    from: start + i * step,
    to: start + (i + 1) * step,
    count: 0
  }));
  for (const v of values)
    bins[Math.min(count - 1, Math.max(0, stepsFrom(v, start, step)))].count +=
      1;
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
  const rowEnds: number[] = [];
  const placed = marks
    .filter((mark) => Number.isFinite(mark.value))
    .map((mark) => {
      const before = mark.value < low;
      const after = mark.value > high;
      const at = x(Math.min(high, Math.max(low, mark.value)));
      const words = truncate(
        `${before ? "\u2190 " : ""}${mark.label} ${markText(mark.value)}${after ? " \u2192" : ""}`,
        charsThatFit(120, 12)
      );
      const onLeft = !before && at > width - 130;
      const from = onLeft ? at - 4 - textWidth(words, 12) : at + 4;
      return { mark, at, words, onLeft, inside: !before && !after, from };
    })
    .sort((a, b) => a.from - b.from)
    .map((m) => {
      let row = rowEnds.findIndex((end) => end + 6 <= m.from);
      if (row < 0) row = rowEnds.length < MARK_ROWS ? rowEnds.length : -1;
      if (row >= 0) rowEnds[row] = m.from + textWidth(m.words, 12) + 8;
      return { ...m, row };
    });
  const top = 30 + Math.max(0, rowEnds.length - 1) * MARK_ROW;
  const linesFrom = top - 12;
  const y = (v: number) => bottom - (v / counts.max) * (bottom - top);
  const inHighlight = (bin: Bin) =>
    !highlight ||
    (bin.to > Math.min(...highlight) && bin.from < Math.max(...highlight));
  const every = Math.max(
    1,
    Math.ceil(widest / Math.max(1, x(low + step) - x(low)))
  );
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
      {placed.map(({ mark, at, words, onLeft, inside, row }, i) => (
        <g key={i}>
          <title>{`${mark.label}: ${markText(mark.value)}`}</title>
          {inside && (
            <line
              x1={at}
              x2={at}
              y1={linesFrom}
              y2={bottom}
              className="stroke-gryt-text"
              strokeDasharray="4 3"
              strokeWidth={1.5}
            />
          )}
          {row >= 0 && (
            <text
              x={at + (onLeft ? -4 : 4)}
              y={12 + row * MARK_ROW}
              textAnchor={onLeft ? "end" : "start"}
              className="fill-gryt-text text-[12px]"
            >
              {words}
            </text>
          )}
        </g>
      ))}
    </ChartFrame>
  );
}
