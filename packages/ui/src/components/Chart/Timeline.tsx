"use client";

import { ChartFrame, ValueAxis } from "./chartParts";
import type { ChartFrameProps } from "./chartParts";
import {
  charsThatFit,
  cleanValue,
  formatValue,
  LIMIT,
  niceScale,
  textWidth,
  truncate,
  valueDigits
} from "./chartScale";
import type { ChartValueFormat } from "./chartScale";
import { useChartWidth } from "./useChartWidth";

export interface TimelineRow {
  label: string;
  /** From the start of whatever is measured. A row where either end isn't finite is left out, reversed ends are swapped, and a negative end is drawn at 0 but written as it is. */
  start: number;
  end: number;
  /** Drawn in the accent, with the rest in grey. With none highlighted every span is accent. */
  highlight?: boolean;
}

export interface TimelineProps extends ChartFrameProps, ChartValueFormat {
  /** Drawn top to bottom in the order given, like a waterfall. */
  rows: TimelineRow[];
}

const ROW = 30;
const BAR = 18;

/** When each step starts and ends, one row each on a shared time axis, like a network waterfall. */
export function Timeline({
  rows: given,
  unit,
  format,
  ...frame
}: TimelineProps) {
  const [frameRef, width] = useChartWidth();
  const value = { unit, format };
  const rows = given.flatMap((row) => {
    if (!Number.isFinite(row.start) || !Number.isFinite(row.end)) return [];
    const [from, to] = [row.start, row.end]
      .map((v) => Math.max(-LIMIT, Math.min(LIMIT, v)))
      .sort((p, q) => p - q);
    return [
      {
        label: row.label,
        highlight: row.highlight,
        start: cleanValue(from) ?? 0,
        end: cleanValue(to) ?? 0,
        from,
        to
      }
    ];
  });
  const scale = niceScale(Math.max(0, ...rows.map((row) => row.end)));
  const digits = valueDigits(scale);
  const text = (v: number) => formatValue(v, value, digits);
  const span = (row: (typeof rows)[number]) =>
    `${formatValue(row.from, { format }, digits)} to ${text(row.to)} (${text(row.to - row.from)})`;
  const anyHighlight = rows.some((row) => row.highlight);
  const strong = (row: (typeof rows)[number]) =>
    !anyHighlight || Boolean(row.highlight);
  const label = rows.map((row) => `${row.label}: ${span(row)}`).join("; ");

  const left = Math.min(
    220,
    width * 0.34,
    Math.max(60, ...rows.map((row) => textWidth(row.label, 14) + 20))
  );
  const labelChars = charsThatFit(left - 14, 14);
  const right = Math.max(
    48,
    ...rows.map((row) => textWidth(text(row.to - row.from)) + 16)
  );
  const height = rows.length * ROW + 30;
  const plot = Math.max(80, width - left - right);
  const x = (v: number) => left + (v / scale.max) * plot;
  return (
    <ChartFrame
      {...frame}
      frameRef={frameRef}
      width={width}
      height={height}
      label={label}
    >
      <ValueAxis
        scale={scale}
        x={x}
        top={0}
        bottom={height - 22}
        value={value}
      />
      {rows.map((row, i) => {
        const top = i * ROW + 6;
        const mid = top + BAR / 2;
        const isStrong = strong(row);
        return (
          <g key={i}>
            <text
              x={left - 10}
              y={mid}
              textAnchor="end"
              dominantBaseline="middle"
              className={
                isStrong && anyHighlight
                  ? "fill-gryt-text text-[14px] font-semibold"
                  : "fill-gryt-muted text-[14px]"
              }
            >
              {truncate(row.label, labelChars)}
            </text>
            <rect
              x={x(row.start)}
              y={top}
              width={Math.max(2, x(row.end) - x(row.start))}
              height={BAR}
              rx={4}
              className={
                isStrong
                  ? "fill-(--gryt-chart-accent)"
                  : "fill-(--gryt-chart-muted)"
              }
            >
              <title>{`${row.label}: ${span(row)}`}</title>
            </rect>
            <text
              x={x(row.end) + 8}
              y={mid}
              dominantBaseline="middle"
              className="fill-gryt-text text-[13px] tabular-nums"
            >
              {text(row.to - row.from)}
            </text>
          </g>
        );
      })}
    </ChartFrame>
  );
}
