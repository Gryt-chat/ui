"use client";

import { ChartFrame } from "./chartParts";
import type { ChartFrameProps } from "./chartParts";
import {
  chartColor,
  charsThatFit,
  cleanValue,
  formatValue,
  niceScale,
  textWidth,
  tickLabels,
  ticks,
  truncate,
  valueDigits
} from "./chartScale";
import type { ChartValueFormat } from "./chartScale";
import { useChartWidth } from "./useChartWidth";

export type LineChartX = number | Date;

export interface LineChartSeries {
  label: string;
  /** In x order. A point whose y isn't finite is left out, and a negative y is drawn as 0. */
  points: ReadonlyArray<{ x: LineChartX; y: number }>;
  /** Drawn in the accent, with the other series in grey. */
  highlight?: boolean;
}

export interface LineChartProps extends ChartFrameProps, ChartValueFormat {
  series: LineChartSeries[];
  /** Fills under each line. */
  area?: boolean;
  /** Writes an x value. Dates default to "Jan 5", numbers to plain digits. */
  formatX?: (x: LineChartX) => string;
  /** A shaded stretch of the x axis, such as the week a change shipped. */
  band?: { from: LineChartX; to: LineChartX; label?: string };
}

const HEIGHT = 260;
const TOP = 16;
const BOTTOM = HEIGHT - 28;
const GAP = 30;

const xNumber = (x: LineChartX) => (x instanceof Date ? x.getTime() : x);

function defaultX(x: LineChartX): string {
  if (x instanceof Date)
    return x.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC"
    });
  return formatValue(x, {}, 2);
}

function spreadApart(ys: number[]): number[] {
  const order = ys.map((y, i) => ({ y, i })).sort((a, b) => a.y - b.y);
  const out = [...ys];
  let last = -Infinity;
  for (const { y, i } of order) {
    out[i] = Math.max(y, last + GAP);
    last = out[i];
  }
  const overflow = last - BOTTOM;
  if (overflow > 0)
    order.forEach(({ i }, rank) => {
      out[i] = Math.max(TOP + rank * GAP, out[i] - overflow);
    });
  return out;
}

/** Lines over a number or date axis, each named at its right end instead of in a legend. */
export function LineChart({
  series: given,
  area = false,
  formatX = defaultX,
  band,
  unit,
  format,
  ...frame
}: LineChartProps) {
  const [frameRef, width] = useChartWidth();
  const value = { unit, format };
  const series = given
    .map((line) => ({
      ...line,
      points: line.points.flatMap((p) => {
        const y = cleanValue(p.y);
        const x = xNumber(p.x);
        return y === undefined || !Number.isFinite(x)
          ? []
          : [{ x, y, raw: p.x }];
      })
    }))
    .filter((line) => line.points.length > 0);
  const all = series.flatMap((line) => line.points);
  const scale = niceScale(Math.max(0, ...all.map((p) => p.y)));
  const digits = valueDigits(scale);
  const xs = [...new Set(all.map((p) => p.x))].sort((a, b) => a - b);
  const lowX = xs[0] ?? 0;
  const highX = xs.at(-1) ?? 1;
  const anyHighlight = series.some((line) => line.highlight);
  const color = (line: (typeof series)[number], i: number) => {
    if (anyHighlight)
      return line.highlight
        ? "var(--gryt-chart-accent)"
        : "var(--gryt-chart-muted)";
    return series.length === 1 ? "var(--gryt-chart-accent)" : chartColor(i);
  };

  const yLabels = tickLabels(scale, value);
  const left = Math.max(36, ...yLabels.map((text) => textWidth(text, 12) + 12));
  const ends = series.map((line) => {
    const last = line.points[line.points.length - 1];
    return `${line.label} ${formatValue(last.y, value, digits)}`;
  });
  const right = Math.min(
    width * 0.32,
    Math.max(24, ...ends.map((text) => textWidth(text) + 18))
  );
  const endChars = charsThatFit(right - 18);
  const x = (v: number) =>
    highX === lowX
      ? (left + width - right) / 2
      : left + ((v - lowX) / (highX - lowX)) * (width - left - right);
  const y = (v: number) => BOTTOM - (v / scale.max) * (BOTTOM - TOP);

  const xLabelWidth =
    Math.max(...xs.map((v) => textWidth(formatX(v), 12)), 1) + 12;
  const every = Math.max(
    1,
    Math.ceil((xLabelWidth * xs.length) / Math.max(1, width - left - right))
  );
  const xTicks = xs.filter((_, i) => i % every === 0);
  if (xTicks.length && xTicks[xTicks.length - 1] !== highX) {
    if (x(highX) - x(xTicks[xTicks.length - 1]) < xLabelWidth) xTicks.pop();
    xTicks.push(highX);
  }
  const anchor = (i: number) => {
    if (xTicks.length < 2) return "middle";
    if (i === 0) return "start";
    return i === xTicks.length - 1 ? "end" : "middle";
  };
  const endYs = spreadApart(
    series.map((line) => y(line.points[line.points.length - 1].y))
  );

  const label = series
    .map(
      (line) =>
        `${line.label}: ${line.points.map((p) => `${formatX(p.raw)} ${formatValue(p.y, value, digits)}`).join(", ")}`
    )
    .join("; ");
  const bandX =
    band && [x(xNumber(band.from)), x(xNumber(band.to))].sort((a, b) => a - b);

  return (
    <ChartFrame
      {...frame}
      frameRef={frameRef}
      width={width}
      height={HEIGHT}
      label={label}
    >
      {bandX && Number.isFinite(bandX[0]) && Number.isFinite(bandX[1]) && (
        <g>
          <title>
            {band?.label ?? `${formatX(band.from)} to ${formatX(band.to)}`}
          </title>
          <rect
            x={Math.max(left, bandX[0])}
            y={TOP}
            width={Math.max(
              2,
              Math.min(width - right, bandX[1]) - Math.max(left, bandX[0])
            )}
            height={BOTTOM - TOP}
            className="fill-gryt-muted opacity-10"
          />
          {band?.label && (
            <text
              x={Math.max(left, bandX[0]) + 6}
              y={TOP + 14}
              className="fill-gryt-muted text-[12px]"
            >
              {truncate(
                band.label,
                charsThatFit(Math.max(40, bandX[1] - bandX[0]) - 8, 12)
              )}
            </text>
          )}
        </g>
      )}
      {ticks(scale).map((t, i) => (
        <g key={i}>
          <line
            x1={left}
            x2={width - right}
            y1={y(t)}
            y2={y(t)}
            className="stroke-gryt-border"
          />
          <text
            x={left - 8}
            y={y(t)}
            textAnchor="end"
            dominantBaseline="middle"
            className="fill-gryt-muted text-[12px] tabular-nums"
          >
            {yLabels[i]}
          </text>
        </g>
      ))}
      {xTicks.map((v, i) => (
        <text
          key={i}
          x={x(v)}
          y={BOTTOM + 18}
          textAnchor={anchor(i)}
          className="fill-gryt-muted text-[12px] tabular-nums"
        >
          {formatX(v)}
        </text>
      ))}
      {series.map((line, i) => {
        const stroke = color(line, i);
        const path = line.points.map(
          (p) => `${x(p.x).toFixed(2)},${y(p.y).toFixed(2)}`
        );
        const last = line.points[line.points.length - 1];
        const lastText = formatValue(last.y, value, digits);
        const withValue = line.label.length + lastText.length + 1 <= endChars;
        return (
          <g key={i}>
            {area && path.length > 1 && (
              <path
                d={`M${path.join("L")}L${x(last.x).toFixed(2)},${BOTTOM}L${x(line.points[0].x).toFixed(2)},${BOTTOM}Z`}
                fill={stroke}
                opacity={0.12}
              />
            )}
            {path.length > 1 && (
              <polyline
                points={path.join(" ")}
                fill="none"
                stroke={stroke}
                strokeWidth={line.highlight || !anyHighlight ? 2.5 : 1.5}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            )}
            {line.points.map((p, j) => (
              <circle
                key={j}
                cx={x(p.x)}
                cy={y(p.y)}
                r={j === line.points.length - 1 ? 3.5 : 2.5}
                fill={stroke}
              >
                <title>{`${line.label}, ${formatX(p.raw)}: ${formatValue(p.y, value, digits)}`}</title>
              </circle>
            ))}
            <text
              x={width - right + 10}
              y={endYs[i]}
              dominantBaseline="middle"
              className="text-[13px] tabular-nums"
            >
              <tspan
                className={
                  line.highlight || !anyHighlight
                    ? "fill-gryt-text font-semibold"
                    : "fill-gryt-muted"
                }
              >
                {withValue ? line.label : truncate(line.label, endChars)}
              </tspan>
              {withValue && (
                <tspan dx={6} className="fill-gryt-muted">
                  {lastText}
                </tspan>
              )}
            </text>
          </g>
        );
      })}
    </ChartFrame>
  );
}
