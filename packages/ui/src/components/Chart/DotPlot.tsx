"use client";

import { ChartFrame, ValueAxis } from "./chartParts";
import type { ChartFrameProps } from "./chartParts";
import { ColumnGrid } from "./Columns";
import {
  charsThatFit,
  cleanValue,
  columnsLeft,
  COLUMNS_HEIGHT,
  formatValue,
  niceScale,
  textWidth,
  truncate,
  valueDigits,
  wrapLabel
} from "./chartScale";
import type { ChartValueFormat } from "./chartScale";
import { useChartWidth } from "./useChartWidth";

export interface DotPlotRow {
  label: string;
  /** Every measurement, one dot each. Values that aren't finite are left out; a negative one is drawn at 0 but written as it is. */
  samples: readonly number[];
  /** Drawn in the accent, with the rest in grey. With none highlighted every row is accent. */
  highlight?: boolean;
}

export interface DotPlotProps extends ChartFrameProps, ChartValueFormat {
  /** A row with no finite samples is left out. */
  rows: DotPlotRow[];
  orientation?: "horizontal" | "vertical";
  /** Orders rows by median. Keeps the order given unless set. */
  sort?: "ascending" | "descending";
}

interface Sample {
  drawn: number;
  real: number;
}

const ROW = 34;
const BAND = 24;
const DOT = 2.5;
const DOT_OPACITY = 0.6;
const LISTED = 50;

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function extent(values: number[]): [number, number] {
  let low = Infinity;
  let high = -Infinity;
  for (const v of values) {
    if (v < low) low = v;
    if (v > high) high = v;
  }
  return [low, high];
}

// A hash of the index, so the spread is the same on the server and never lines up with sorted samples.
function jitter(j: number): number {
  const h = Math.sin((j + 1) * 12.9898) * 43758.5453;
  return h - Math.floor(h);
}

/** Every sample of each row as a dot, with a line at the median. Columns by default. */
export function DotPlot({
  rows: given,
  orientation = "vertical",
  sort,
  unit,
  format,
  ...frame
}: DotPlotProps) {
  const [frameRef, width] = useChartWidth();
  const value = { unit, format };
  const cleaned = given.flatMap((row) => {
    const samples: Sample[] = row.samples.flatMap((real) => {
      const drawn = cleanValue(real);
      return drawn === undefined ? [] : [{ drawn, real }];
    });
    if (!samples.length) return [];
    const mid = median(samples.map((s) => s.real));
    const top = extent(samples.map((s) => s.drawn))[1];
    return [
      {
        label: row.label,
        highlight: row.highlight,
        samples,
        median: mid,
        drawnMedian: cleanValue(mid) ?? 0,
        top
      }
    ];
  });
  const rows = sort
    ? [...cleaned].sort((a, b) =>
        sort === "ascending" ? a.median - b.median : b.median - a.median
      )
    : cleaned;
  const scale = niceScale(Math.max(0, ...rows.map((row) => row.top)));
  const digits = valueDigits(scale);
  const text = (v: number) => formatValue(v, value, digits);
  const anyHighlight = rows.some((row) => row.highlight);
  // The fill is see-through, so a full-opacity ring keeps each dot at 3:1.
  const dotClass = (row: (typeof rows)[number]) =>
    !anyHighlight || row.highlight
      ? "fill-(--gryt-chart-accent) stroke-(--gryt-chart-accent)"
      : "fill-(--gryt-chart-muted) stroke-(--gryt-chart-muted)";
  const rowText = (row: (typeof rows)[number]) => {
    const reals = row.samples.map((s) => s.real);
    const [low, high] = extent(reals);
    const list =
      reals.length <= LISTED
        ? reals.map(text).join(", ")
        : `${String(reals.length)} samples from ${text(low)} to ${text(high)}`;
    return `${row.label}: median ${text(row.median)}; ${list}`;
  };
  const label = rows.map(rowText).join(". ");
  const frameProps = { ...frame, frameRef, width, label };

  if (orientation === "vertical") {
    const left = columnsLeft(scale, value);
    const top = 30;
    const bottom = COLUMNS_HEIGHT - 50;
    const slot = (width - left - 8) / Math.max(1, rows.length);
    const band = Math.max(8, Math.min(40, slot * 0.6));
    const maxChars = charsThatFit(slot - 6);
    const y = (v: number) => bottom - (v / scale.max) * (bottom - top);
    const showMedian = rows.every(
      (row) => textWidth(text(row.median)) <= slot - 6
    );
    return (
      <ChartFrame {...frameProps} height={COLUMNS_HEIGHT}>
        <ColumnGrid scale={scale} value={value} width={width} y={y} />
        {rows.map((row, i) => {
          const cx = left + slot * (i + 0.5);
          return (
            <g key={i}>
              {row.samples.map((s, j) => (
                <circle
                  key={j}
                  cx={cx - band / 2 + jitter(j) * band}
                  cy={y(s.drawn)}
                  r={DOT}
                  fillOpacity={DOT_OPACITY}
                  strokeWidth={1}
                  className={dotClass(row)}
                >
                  <title>{`${row.label}: ${text(s.real)}`}</title>
                </circle>
              ))}
              <line
                x1={cx - band / 2 - 4}
                x2={cx + band / 2 + 4}
                y1={y(row.drawnMedian)}
                y2={y(row.drawnMedian)}
                className="stroke-gryt-text"
                strokeWidth={2}
              >
                <title>{`${row.label}, median: ${text(row.median)}`}</title>
              </line>
              {showMedian && (
                <text
                  x={cx}
                  y={y(row.top) - 8}
                  textAnchor="middle"
                  className="fill-gryt-text text-[13px] tabular-nums"
                >
                  {text(row.median)}
                </text>
              )}
              <text
                y={bottom + 20}
                textAnchor="middle"
                className="fill-gryt-muted text-[13px]"
              >
                {wrapLabel(row.label, maxChars).map((line, j) => (
                  <tspan key={j} x={cx} dy={j ? 16 : 0}>
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}
      </ChartFrame>
    );
  }

  const left = Math.min(
    260,
    width * 0.38,
    Math.max(60, ...rows.map((row) => textWidth(row.label, 14) + 20))
  );
  const labelChars = charsThatFit(left - 14, 14);
  const right = Math.max(
    56,
    ...rows.map((row) => textWidth(text(row.median)) + 16)
  );
  const height = rows.length * ROW + 30;
  const plot = Math.max(80, width - left - right);
  const x = (v: number) => left + (v / scale.max) * plot;
  return (
    <ChartFrame {...frameProps} height={height}>
      <ValueAxis
        scale={scale}
        x={x}
        top={0}
        bottom={height - 22}
        value={value}
      />
      {rows.map((row, i) => {
        const top = i * ROW + 5;
        const mid = top + BAND / 2;
        return (
          <g key={i}>
            <text
              x={left - 10}
              y={mid}
              textAnchor="end"
              dominantBaseline="middle"
              className="fill-gryt-muted text-[14px]"
            >
              {truncate(row.label, labelChars)}
            </text>
            {row.samples.map((s, j) => (
              <circle
                key={j}
                cx={x(s.drawn)}
                cy={top + jitter(j) * BAND}
                r={DOT}
                fillOpacity={DOT_OPACITY}
                strokeWidth={1}
                className={dotClass(row)}
              >
                <title>{`${row.label}: ${text(s.real)}`}</title>
              </circle>
            ))}
            <line
              x1={x(row.drawnMedian)}
              x2={x(row.drawnMedian)}
              y1={top - 3}
              y2={top + BAND + 3}
              className="stroke-gryt-text"
              strokeWidth={2}
            >
              <title>{`${row.label}, median: ${text(row.median)}`}</title>
            </line>
            <text
              x={x(row.top) + 10}
              y={mid}
              dominantBaseline="middle"
              className="fill-gryt-text text-[13px] tabular-nums"
            >
              {text(row.median)}
            </text>
          </g>
        );
      })}
    </ChartFrame>
  );
}
