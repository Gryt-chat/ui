"use client";

import { ChartFrame, ValueAxis } from "./chartParts";
import { ChartLegend, Columns } from "./Columns";
import type { ChartFrameProps } from "./chartParts";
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
  valueDigits
} from "./chartScale";
import type { ChartValueFormat } from "./chartScale";
import { useChartWidth } from "./useChartWidth";

export interface BarChartRow {
  label: string;
  /** Zero or more. A negative value is drawn at 0 but written as it is, and a row whose value isn't finite is left out. */
  value: number;
  /** A whisker over the bar: one number runs from the value to it (a p95), a pair is a low to high range. */
  whisker?: number | readonly [number, number];
  /** Drawn in the accent, with the rest in grey. With no row highlighted every bar is accent. */
  highlight?: boolean;
}

export interface BarChartProps extends ChartFrameProps, ChartValueFormat {
  rows: BarChartRow[];
  orientation?: "horizontal" | "vertical";
  /** Keeps the order given unless set. */
  sort?: "ascending" | "descending";
}

interface Row {
  label: string;
  value: number;
  real: number;
  range?: [number, number];
  highlight?: boolean;
}

const ROW = 34;
const BAR = 24;
const GROUP = 78;

function whiskerRange(
  value: number,
  whisker: BarChartRow["whisker"]
): [number, number] | undefined {
  if (whisker === undefined) return undefined;
  const ends = (typeof whisker === "number" ? [value, whisker] : [...whisker])
    .map(cleanValue)
    .filter((end) => end !== undefined);
  return ends.length === 2 ? [Math.min(...ends), Math.max(...ends)] : undefined;
}

function clean(rows: BarChartRow[]): Row[] {
  return rows.flatMap((row) => {
    const value = cleanValue(row.value);
    if (value === undefined) return [];
    const range = whiskerRange(value, row.whisker);
    return [
      {
        label: row.label,
        value,
        real: row.value,
        range,
        highlight: row.highlight
      }
    ];
  });
}

function rowText(row: Row, value: ChartValueFormat, digits: number): string {
  const spread = row.range
    ? ` (${formatValue(row.range[0], value, digits)} to ${formatValue(row.range[1], value, digits)})`
    : "";
  return `${formatValue(row.real, value, digits)}${spread}`;
}

const barClass = (strong: boolean) =>
  strong ? "fill-(--gryt-chart-accent)" : "fill-(--gryt-chart-muted)";

/** One bar per row with its value written at the end. Columns by default; horizontal puts the labels on the left. */
export function BarChart({
  rows: given,
  orientation = "vertical",
  sort,
  unit,
  format,
  ...frame
}: BarChartProps) {
  const [frameRef, width] = useChartWidth();
  const value = { unit, format };
  const cleaned = clean(given);
  const rows = sort
    ? [...cleaned].sort((a, b) =>
        sort === "ascending" ? a.value - b.value : b.value - a.value
      )
    : cleaned;
  const scale = niceScale(
    Math.max(0, ...rows.map((row) => row.range?.[1] ?? row.value))
  );
  const digits = valueDigits(scale);
  const anyHighlight = rows.some((row) => row.highlight);
  const strong = (row: Row) => row.highlight || !anyHighlight;
  const label = rows
    .map((row) => `${row.label} ${rowText(row, value, digits)}`)
    .join("; ");
  const frameProps = { ...frame, frameRef, width, label };

  if (orientation === "vertical") {
    const groups = rows.map((row) => ({
      label: row.label,
      strong: strong(row) && anyHighlight,
      bars: [
        {
          value: row.value,
          shown: row.real,
          range: row.range,
          className: barClass(strong(row)),
          title: `${row.label}: ${rowText(row, value, digits)}`
        }
      ]
    }));
    return (
      <ChartFrame {...frameProps} height={COLUMNS_HEIGHT}>
        <Columns
          groups={groups}
          scale={scale}
          value={value}
          digits={digits}
          width={width}
        />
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
    ...rows.map((row) => textWidth(formatValue(row.real, value, digits)) + 16)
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
        const y = i * ROW + 6;
        const mid = y + BAR / 2;
        const range = row.range;
        return (
          <g key={i}>
            <title>{`${row.label}: ${rowText(row, value, digits)}`}</title>
            <text
              x={left - 10}
              y={mid}
              textAnchor="end"
              dominantBaseline="middle"
              className={
                strong(row) && anyHighlight
                  ? "fill-gryt-text text-[14px] font-semibold"
                  : "fill-gryt-muted text-[14px]"
              }
            >
              {truncate(row.label, labelChars)}
            </text>
            <rect
              x={left}
              y={y}
              width={x(row.value) - left}
              height={BAR}
              rx={6}
              className={barClass(strong(row))}
            />
            {range && (
              <g className="stroke-gryt-muted" strokeWidth={1.5}>
                <line x1={x(range[0])} x2={x(range[1])} y1={mid} y2={mid} />
                <line
                  x1={x(range[1])}
                  x2={x(range[1])}
                  y1={mid - 7}
                  y2={mid + 7}
                />
                {range[0] !== row.value && (
                  <line
                    x1={x(range[0])}
                    x2={x(range[0])}
                    y1={mid - 7}
                    y2={mid + 7}
                  />
                )}
              </g>
            )}
            <text
              x={x(Math.max(row.value, range?.[1] ?? 0)) + 8}
              y={mid}
              dominantBaseline="middle"
              className="fill-gryt-text text-[13px] tabular-nums"
            >
              {formatValue(row.real, value, digits)}
            </text>
          </g>
        );
      })}
    </ChartFrame>
  );
}

export interface PairedBarChartRow {
  label: string;
  /** Zero or more, like BarChart's values. A row where either side isn't finite is left out. */
  before: number;
  after: number;
}

export interface PairedBarChartProps extends ChartFrameProps, ChartValueFormat {
  rows: PairedBarChartRow[];
  orientation?: "horizontal" | "vertical";
  /** Names written in front of each value. */
  labels?: readonly [before: string, after: string];
}

/** Before and after for each row, the new one in the accent. Columns by default, with a legend naming the two. */
export function PairedBarChart({
  rows: given,
  orientation = "vertical",
  labels = ["Before", "After"],
  unit,
  format,
  ...frame
}: PairedBarChartProps) {
  const [frameRef, width] = useChartWidth();
  const value = { unit, format };
  const rows = given.flatMap((row) => {
    const before = cleanValue(row.before);
    const after = cleanValue(row.after);
    return before === undefined || after === undefined
      ? []
      : [
          {
            label: row.label,
            pair: [before, after],
            real: [row.before, row.after]
          }
        ];
  });
  const scale = niceScale(Math.max(0, ...rows.flatMap((row) => row.pair)));
  const digits = valueDigits(scale);
  const label = rows
    .map(
      (row) =>
        `${row.label}: ${labels[0]} ${formatValue(row.real[0], value, digits)}, ${labels[1]} ${formatValue(row.real[1], value, digits)}`
    )
    .join("; ");
  if (orientation === "vertical") {
    const left = columnsLeft(scale, value);
    const legend = legendHeight([...labels], left, width);
    const groups = rows.map((row) => ({
      label: row.label,
      bars: row.pair.map((v, j) => ({
        value: v,
        shown: row.real[j],
        className: barClass(j === 1),
        title: `${row.label}, ${labels[j]}: ${formatValue(row.real[j], value, digits)}`
      }))
    }));
    return (
      <ChartFrame
        {...frame}
        frameRef={frameRef}
        width={width}
        height={COLUMNS_HEIGHT + legend}
        label={label}
      >
        <ChartLegend
          left={left}
          width={width}
          items={labels.map((name, j) => ({
            label: name,
            className: barClass(j === 1)
          }))}
        />
        <g transform={`translate(0 ${String(legend)})`}>
          <Columns
            groups={groups}
            scale={scale}
            value={value}
            digits={digits}
            width={width}
          />
        </g>
      </ChartFrame>
    );
  }
  const left = 20;
  const right = Math.max(
    56,
    ...rows.flatMap((row) =>
      row.real.map(
        (v, i) =>
          textWidth(`${labels[i]} ${formatValue(v, value, digits)}`) + 20
      )
    )
  );
  const height = rows.length * GROUP + 30;
  const plot = Math.max(80, width - left - right);
  const x = (v: number) => left + (v / scale.max) * plot;
  const labelChars = charsThatFit(width - left * 2, 14);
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
        top={16}
        bottom={height - 22}
        value={value}
      />
      {rows.map((row, i) => {
        const y = i * GROUP + 4;
        return (
          <g key={i}>
            <text x={left} y={y + 10} className="fill-gryt-muted text-[14px]">
              {truncate(row.label, labelChars)}
            </text>
            {row.pair.map((v, j) => (
              <g key={j}>
                <title>{`${row.label}, ${labels[j]}: ${formatValue(row.real[j], value, digits)}`}</title>
                <rect
                  x={left}
                  y={y + 18 + j * 26}
                  width={x(v) - left}
                  height={22}
                  rx={5}
                  className={barClass(j === 1)}
                />
                <text
                  x={x(v) + 8}
                  y={y + 29 + j * 26}
                  dominantBaseline="middle"
                  className="text-[13px] tabular-nums"
                >
                  <tspan
                    className={
                      j ? "fill-gryt-text font-semibold" : "fill-gryt-muted"
                    }
                  >
                    {labels[j]}
                  </tspan>
                  <tspan dx={6} className="fill-gryt-text">
                    {formatValue(row.real[j], value, digits)}
                  </tspan>
                </text>
              </g>
            ))}
          </g>
        );
      })}
    </ChartFrame>
  );
}
