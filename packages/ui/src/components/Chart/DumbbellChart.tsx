"use client";

import { ChartFrame, ValueAxis } from "./chartParts";
import type { ChartFrameProps } from "./chartParts";
import { ChartLegend, ColumnGrid } from "./Columns";
import {
  charsThatFit,
  cleanValue,
  columnsLeft,
  COLUMNS_HEIGHT,
  formatValue,
  legendHeight,
  niceScale,
  textWidth,
  truncate,
  valueDigits,
  wrapLabel
} from "./chartScale";
import type { ChartValueFormat } from "./chartScale";
import { useChartWidth } from "./useChartWidth";

export interface DumbbellChartRow {
  label: string;
  /** A row where either side isn't finite is left out. A negative value is drawn at 0 but written as it is. */
  before: number;
  after: number;
}

export interface DumbbellChartProps extends ChartFrameProps, ChartValueFormat {
  rows: DumbbellChartRow[];
  orientation?: "horizontal" | "vertical";
  /** Names for the two dots, in the legend and in front of each value. */
  labels?: readonly [before: string, after: string];
}

const ROW = 34;
const DOT = 5;
const DOT_CLASS = [
  "fill-(--gryt-chart-muted)",
  "fill-(--gryt-chart-accent)"
] as const;

interface Spot {
  x: number;
  y: number;
  anchor: "start" | "middle" | "end";
  middle: boolean;
}

function columnSpot(
  cx: number,
  cy: number,
  above: boolean,
  words: number,
  slot: number,
  bottom: number
): Spot | undefined {
  if (above) return { x: cx, y: cy - DOT - 7, anchor: "middle", middle: false };
  if (cy + DOT + 15 < bottom - 4)
    return { x: cx, y: cy + DOT + 15, anchor: "middle", middle: false };
  if (words <= slot / 2 - DOT - 6)
    return { x: cx + DOT + 4, y: cy, anchor: "start", middle: true };
  return undefined;
}

function rowSpot(
  at: number,
  mid: number,
  toRight: boolean,
  words: number,
  left: number
): Spot {
  if (toRight)
    return { x: at + DOT + 6, y: mid, anchor: "start", middle: true };
  if (at - DOT - 6 - words > left + 2)
    return { x: at - DOT - 6, y: mid, anchor: "end", middle: true };
  return { x: at - DOT, y: mid - DOT - 5, anchor: "start", middle: false };
}

const valueClass = (strong: number) =>
  strong
    ? "fill-gryt-text text-[13px] font-semibold tabular-nums"
    : "fill-gryt-muted text-[13px] tabular-nums";

/** Where each row started and where it ended up, as two dots joined by a line. Columns by default. */
export function DumbbellChart({
  rows: given,
  orientation = "vertical",
  labels = ["Before", "After"],
  unit,
  format,
  ...frame
}: DumbbellChartProps) {
  const [frameRef, width] = useChartWidth();
  const value = { unit, format };
  const rows = given.flatMap((row) => {
    const pair = [cleanValue(row.before), cleanValue(row.after)];
    if (pair[0] === undefined || pair[1] === undefined) return [];
    return [
      {
        label: row.label,
        drawn: [pair[0], pair[1]],
        real: [row.before, row.after]
      }
    ];
  });
  const scale = niceScale(Math.max(0, ...rows.flatMap((row) => row.drawn)));
  const digits = valueDigits(scale);
  const label = rows
    .map(
      (row) =>
        `${row.label}: ${labels[0]} ${formatValue(row.real[0], value, digits)}, ${labels[1]} ${formatValue(row.real[1], value, digits)}`
    )
    .join("; ");
  const legend = labels.map((name, j) => ({
    label: name,
    className: DOT_CLASS[j]
  }));
  const frameProps = { ...frame, frameRef, width, label };
  const named = (v: number, j: number, fmt: ChartValueFormat = value) =>
    `${labels[j]} ${formatValue(v, fmt, digits)}`;
  const title = (row: (typeof rows)[number], j: number) =>
    `${row.label}, ${labels[j]}: ${formatValue(row.real[j], value, digits)}`;

  if (orientation === "vertical") {
    const left = columnsLeft(scale, value);
    const legendSize = legendHeight([...labels], left, width);
    const top = 30;
    const bottom = COLUMNS_HEIGHT - 50;
    const slot = (width - left - 8) / Math.max(1, rows.length);
    const maxChars = charsThatFit(slot - 6);
    const y = (v: number) => bottom - (v / scale.max) * (bottom - top);
    const fits = (fmt: ChartValueFormat) =>
      rows.every((row) =>
        row.real.every((v, j) => textWidth(named(v, j, fmt)) <= slot - 6)
      );
    const shown = [value, { format: value.format }].find(fits);
    return (
      <ChartFrame {...frameProps} height={COLUMNS_HEIGHT + legendSize}>
        <ChartLegend left={left} width={width} items={legend} />
        <g transform={`translate(0 ${String(legendSize)})`}>
          <ColumnGrid scale={scale} value={value} width={width} y={y} />
          {rows.map((row, i) => {
            const cx = left + slot * (i + 0.5);
            const ys = row.drawn.map(y);
            const up = ys[1] <= ys[0] ? 1 : 0;
            return (
              <g key={i}>
                <line
                  x1={cx}
                  x2={cx}
                  y1={ys[0]}
                  y2={ys[1]}
                  className="stroke-gryt-muted"
                  strokeWidth={2}
                />
                {row.drawn.map((_, j) => {
                  const words = shown ? named(row.real[j], j, shown) : "";
                  const spot = shown
                    ? columnSpot(
                        cx,
                        ys[j],
                        j === up,
                        textWidth(words),
                        slot,
                        bottom
                      )
                    : undefined;
                  return (
                    <g key={j}>
                      <circle
                        cx={cx}
                        cy={ys[j]}
                        r={DOT}
                        className={DOT_CLASS[j]}
                      >
                        <title>{title(row, j)}</title>
                      </circle>
                      {spot && (
                        <text
                          x={spot.x}
                          y={spot.y}
                          textAnchor={spot.anchor}
                          dominantBaseline={spot.middle ? "middle" : undefined}
                          className={valueClass(j)}
                        >
                          {words}
                        </text>
                      )}
                    </g>
                  );
                })}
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
        </g>
      </ChartFrame>
    );
  }

  const left = Math.min(
    260,
    width * 0.38,
    Math.max(60, ...rows.map((row) => textWidth(row.label, 14) + 20))
  );
  const labelChars = charsThatFit(left - 14, 14);
  const legendSize = legendHeight([...labels], left, width);
  const right = Math.max(
    40,
    ...rows.flatMap((row) =>
      row.real.map((v, j) => textWidth(named(v, j)) + 16)
    )
  );
  const height = legendSize + rows.length * ROW + 30;
  const plot = Math.max(80, width - left - right);
  const x = (v: number) => left + (v / scale.max) * plot;
  return (
    <ChartFrame {...frameProps} height={height}>
      <ChartLegend left={left} width={width} items={legend} />
      <g transform={`translate(0 ${String(legendSize)})`}>
        <ValueAxis
          scale={scale}
          x={x}
          top={0}
          bottom={height - legendSize - 22}
          value={value}
        />
        {rows.map((row, i) => {
          const mid = i * ROW + 18;
          const xs = row.drawn.map(x);
          const rightmost = xs[1] >= xs[0] ? 1 : 0;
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
              <line
                x1={xs[0]}
                x2={xs[1]}
                y1={mid}
                y2={mid}
                className="stroke-gryt-muted"
                strokeWidth={2}
              />
              {xs.map((at, j) => {
                const words = named(row.real[j], j);
                const spot = rowSpot(
                  at,
                  mid,
                  j === rightmost,
                  textWidth(words),
                  left
                );
                return (
                  <g key={j}>
                    <circle cx={at} cy={mid} r={DOT} className={DOT_CLASS[j]}>
                      <title>{title(row, j)}</title>
                    </circle>
                    <text
                      x={spot.x}
                      y={spot.y}
                      textAnchor={spot.anchor}
                      dominantBaseline={spot.middle ? "middle" : undefined}
                      className={valueClass(j)}
                    >
                      {words}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>
    </ChartFrame>
  );
}
