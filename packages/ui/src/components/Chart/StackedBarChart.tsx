"use client";

import { ChartFrame, ValueAxis } from "./chartParts";
import type { ChartFrameProps } from "./chartParts";
import { ChartLegend, ColumnGrid } from "./Columns";
import {
  chartColor,
  charsThatFit,
  cleanValue,
  columnsLeft,
  COLUMNS_HEIGHT,
  formatValue,
  legendHeight,
  LIMIT,
  niceScale,
  stepDecimals,
  textWidth,
  truncate,
  valueDigits,
  wrapLabel
} from "./chartScale";
import type { ChartValueFormat, Scale } from "./chartScale";
import { useChartWidth } from "./useChartWidth";

export interface StackedBarChartRow {
  label: string;
  /** One per series, in the same order. A value that isn't finite is left out, and a negative one counts as 0 but is written as it is. */
  values: readonly number[];
}

export interface StackedBarChartProps
  extends ChartFrameProps, ChartValueFormat {
  /** Names of the parts, bottom (or left) first. The first five get the chart colours and the rest share one grey. */
  series: readonly string[];
  /** A row with no finite values is left out. */
  rows: StackedBarChartRow[];
  orientation?: "horizontal" | "vertical";
  /** Draws every bar as 100% and each part as its share of the row. */
  percent?: boolean;
}

interface Part {
  series: number;
  value: number;
  real: number;
  share: number;
  from: number;
  to: number;
  seam: boolean;
}

const ROW = 34;
const BAR = 24;
const SEAM = 1.5;
const PERCENT: Scale = { max: 100, step: 25 };

function wholeShares(values: number[], total: number): number[] {
  if (!total) return values.map(() => 0);
  const raw = values.map((v) => (v / total) * 100);
  const shares = raw.map(Math.floor);
  const left = 100 - shares.reduce((sum, v) => sum + v, 0);
  raw
    .map((v, i) => ({ i, rest: v - Math.floor(v) }))
    .sort((a, b) => b.rest - a.rest)
    .slice(0, left)
    .forEach(({ i }) => (shares[i] += 1));
  return shares;
}

function partsOf(values: readonly number[], count: number) {
  return Array.from({ length: count }, (_, i) => ({
    series: i,
    real: values[i],
    value: cleanValue(values[i])
  })).filter(
    (part): part is { series: number; real: number; value: number } =>
      part.value !== undefined
  );
}

const totalOf = (parts: { value: number }[]) =>
  parts.reduce((sum, part) => sum + part.value, 0);

function stack(
  parts: ReturnType<typeof partsOf>,
  percent: boolean,
  scaleBy: number
) {
  const total = totalOf(parts);
  const shares = wholeShares(
    parts.map((part) => part.value),
    total
  );
  let drawBy = scaleBy;
  if (percent) drawBy = total ? 100 / total : 0;
  const first = parts.findIndex((part) => part.value * drawBy > 0);
  let at = 0;
  const stacked: Part[] = parts.map((part, i) => {
    const from = at;
    at += part.value * drawBy;
    return {
      ...part,
      share: shares[i],
      from,
      to: at,
      seam: first >= 0 && i > first
    };
  });
  return { parts: stacked, total, drawn: at };
}

/** Parts of a whole for each row, stacked in one bar. Columns by default; horizontal puts the labels on the left. */
export function StackedBarChart({
  series,
  rows: given,
  orientation = "vertical",
  percent = false,
  unit,
  format,
  ...frame
}: StackedBarChartProps) {
  const [frameRef, width] = useChartWidth();
  const value = { unit, format };
  const found = given
    .map((row) => ({
      label: row.label,
      parts: partsOf(row.values, series.length)
    }))
    .filter((row) => row.parts.length > 0);
  // One factor for every row, so rows past 1e300 stay comparable; the axis divides it back out.
  const biggest = Math.max(0, ...found.map((row) => totalOf(row.parts)));
  const drawBy = biggest > LIMIT ? LIMIT / biggest : 1;
  const rows = found.map((row) => ({
    label: row.label,
    ...stack(row.parts, percent, drawBy)
  }));
  const totals = niceScale(Math.max(0, ...rows.map((row) => row.drawn)));
  const scale = percent ? PERCENT : totals;
  let axis: ChartValueFormat = value;
  if (drawBy !== 1)
    axis = {
      unit,
      format: (v: number) =>
        formatValue(v / drawBy, { format }, stepDecimals(totals.step))
    };
  if (percent) axis = { unit: "%" };
  const digits = valueDigits(totals);
  const amount = (v: number) => formatValue(v, value, digits);
  const shareText = (part: Part) =>
    part.share === 0 && part.value > 0 ? "<1%" : `${String(part.share)}%`;
  const partText = (part: Part, total: number) => {
    const share = percent && total ? ` (${shareText(part)})` : "";
    return `${series[part.series]} ${amount(part.real)}${share}`;
  };
  const rowText = (row: (typeof rows)[number]) =>
    `${row.parts.map((part) => partText(part, row.total)).join(", ")}${percent ? "" : `, total ${amount(row.total)}`}`;
  const label = rows.map((row) => `${row.label}: ${rowText(row)}`).join("; ");
  const legend = series.map((name, i) => ({
    label: name,
    color: chartColor(i)
  }));
  const frameProps = { ...frame, frameRef, width, label };

  if (orientation === "vertical") {
    const left = columnsLeft(scale, axis);
    const legendSize = legendHeight([...series], left, width);
    const top = 26;
    const bottom = COLUMNS_HEIGHT - 50;
    const slot = (width - left - 8) / Math.max(1, rows.length);
    const barWidth = Math.max(4, Math.min(48, slot * 0.6));
    const maxChars = charsThatFit(slot - 6);
    const y = (v: number) => bottom - (v / scale.max) * (bottom - top);
    const fits = (fmt: ChartValueFormat) =>
      rows.every(
        (row) => textWidth(formatValue(row.total, fmt, digits)) <= slot - 6
      );
    const shown = percent
      ? undefined
      : [value, { format: value.format }].find(fits);
    return (
      <ChartFrame {...frameProps} height={COLUMNS_HEIGHT + legendSize}>
        <ChartLegend left={left} width={width} items={legend} />
        <g transform={`translate(0 ${String(legendSize)})`}>
          <ColumnGrid scale={scale} value={axis} width={width} y={y} />
          {rows.map((row, i) => {
            const cx = left + slot * (i + 0.5);
            return (
              <g key={i}>
                {row.parts.map(
                  (part, j) =>
                    part.to > part.from && (
                      <rect
                        key={j}
                        x={cx - barWidth / 2}
                        y={y(part.to)}
                        width={barWidth}
                        height={Math.max(
                          0,
                          y(part.from) - y(part.to) - (part.seam ? SEAM : 0)
                        )}
                        rx={2}
                        fill={chartColor(part.series)}
                      >
                        <title>{`${row.label}, ${partText(part, row.total)}`}</title>
                      </rect>
                    )
                )}
                {shown && (
                  <text
                    x={cx}
                    y={y(row.drawn) - 8}
                    textAnchor="middle"
                    className="fill-gryt-text text-[13px] tabular-nums"
                  >
                    {formatValue(row.total, shown, digits)}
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
  const legendSize = legendHeight([...series], left, width);
  const right = percent
    ? 16
    : Math.max(56, ...rows.map((row) => textWidth(amount(row.total)) + 16));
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
          value={axis}
        />
        {rows.map((row, i) => {
          const y = i * ROW + 6;
          return (
            <g key={i}>
              <text
                x={left - 10}
                y={y + BAR / 2}
                textAnchor="end"
                dominantBaseline="middle"
                className="fill-gryt-muted text-[14px]"
              >
                {truncate(row.label, labelChars)}
              </text>
              {row.parts.map(
                (part, j) =>
                  part.to > part.from && (
                    <rect
                      key={j}
                      x={x(part.from) + (part.seam ? SEAM : 0)}
                      y={y}
                      width={Math.max(
                        0,
                        x(part.to) - x(part.from) - (part.seam ? SEAM : 0)
                      )}
                      height={BAR}
                      rx={2}
                      fill={chartColor(part.series)}
                    >
                      <title>{`${row.label}, ${partText(part, row.total)}`}</title>
                    </rect>
                  )
              )}
              {!percent && (
                <text
                  x={x(row.drawn) + 8}
                  y={y + BAR / 2}
                  dominantBaseline="middle"
                  className="fill-gryt-text text-[13px] tabular-nums"
                >
                  {amount(row.total)}
                </text>
              )}
            </g>
          );
        })}
      </g>
    </ChartFrame>
  );
}
