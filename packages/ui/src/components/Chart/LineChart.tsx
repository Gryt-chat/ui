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
  /** Any order; they're sorted by x. A y that isn't finite breaks the line there. A negative y is drawn at 0 but written as it is. */
  points: ReadonlyArray<{ x: LineChartX; y: number }>;
  /** Drawn in the accent, with the other series in grey. */
  highlight?: boolean;
}

export interface LineChartProps extends ChartFrameProps, ChartValueFormat {
  /** With nothing highlighted, the first five take the chart colours and the rest share one grey. */
  series: LineChartSeries[];
  /** Fills under each line. */
  area?: boolean;
  /** Writes an x value. Dates default to "Jan 5", in local time when every date is a local midnight and in UTC otherwise. Points whose x isn't the same kind as the first one are left out, and so is a band that doesn't match. */
  formatX?: (x: LineChartX) => string;
  /** A shaded stretch of the x axis, such as the week a change shipped. */
  band?: { from: LineChartX; to: LineChartX; label?: string };
}

const HEIGHT = 260;
const TOP = 16;
const BOTTOM = HEIGHT - 28;
const GAP = 30;
const X_LIMIT = 1e300;

interface Point {
  x: number;
  y: number;
  value: number;
  raw: LineChartX;
}

function xNumber(x: LineChartX): number {
  const n = x instanceof Date ? x.getTime() : x;
  return Number.isFinite(n)
    ? Math.max(-X_LIMIT, Math.min(X_LIMIT, n))
    : Number.NaN;
}

function runsOf(line: LineChartSeries, dates: boolean): Point[][] {
  const sorted = line.points
    .filter(
      (p) => p.x instanceof Date === dates && Number.isFinite(xNumber(p.x))
    )
    .map((p) => ({ raw: p.x, x: xNumber(p.x), value: p.y }))
    .sort((a, b) => a.x - b.x);
  let run: Point[] = [];
  const runs = [run];
  for (const p of sorted) {
    const y = cleanValue(p.value);
    if (y !== undefined) run.push({ ...p, y });
    else if (run.length) {
      run = [];
      runs.push(run);
    }
  }
  return runs.filter((r) => r.length > 0);
}

function defaultX(x: LineChartX, timeZone: string | undefined): string {
  if (x instanceof Date)
    return x.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      timeZone
    });
  return formatValue(x, {}, 2);
}

const atLocalMidnight = (d: Date) =>
  d.getHours() === 0 && d.getMinutes() === 0 && d.getSeconds() === 0;

// Days built with new Date(y, m, d) are local midnights; written in UTC they'd show a day early east of UTC.
function dayZone(days: Date[]): string | undefined {
  return days.length > 0 && days.every(atLocalMidnight) ? undefined : "UTC";
}

function spreadApart(ys: number[]): number[] {
  const gap =
    ys.length > 1 ? Math.min(GAP, (BOTTOM - TOP) / (ys.length - 1)) : GAP;
  const order = ys.map((y, i) => ({ y, i })).sort((a, b) => a.y - b.y);
  const out = [...ys];
  let last = -Infinity;
  for (const { y, i } of order) {
    out[i] = Math.max(y, last + gap);
    last = out[i];
  }
  const overflow = last - BOTTOM;
  if (overflow > 0)
    order.forEach(({ i }, rank) => {
      out[i] = Math.max(TOP + rank * gap, out[i] - overflow);
    });
  return out;
}

/** Lines over a number or date axis, each named at its right end instead of in a legend. */
export function LineChart({
  series: given,
  area = false,
  formatX: givenFormatX,
  band,
  unit,
  format,
  ...frame
}: LineChartProps) {
  const [frameRef, width] = useChartWidth();
  const value = { unit, format };
  const dates =
    given
      .flatMap((line) => line.points)
      .find((p) => Number.isFinite(xNumber(p.x)))?.x instanceof Date;
  const toX = (v: number): LineChartX => (dates ? new Date(v) : v);
  const series = given
    .map((line) => {
      const runs = runsOf(line, dates);
      return { ...line, runs, points: runs.flat() };
    })
    .filter((line) => line.points.length > 0);
  const all = series.flatMap((line) => line.points);
  const zone = dayZone(
    all.flatMap((p) => (p.raw instanceof Date ? [p.raw] : []))
  );
  const formatX = givenFormatX ?? ((v: LineChartX) => defaultX(v, zone));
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
    return `${line.label} ${formatValue(last.value, value, digits)}`;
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
    Math.max(...xs.map((v) => textWidth(formatX(toX(v)), 12)), 1) + 12;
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
        `${line.label}: ${line.points.map((p) => `${formatX(p.raw)} ${formatValue(p.value, value, digits)}`).join(", ")}`
    )
    .join("; ");
  let bandX: [number, number] | undefined;
  const bandKind =
    band &&
    band.from instanceof Date === dates &&
    band.to instanceof Date === dates;
  if (band && bandKind && highX > lowX) {
    const [from, to] = [xNumber(band.from), xNumber(band.to)].sort(
      (a, b) => a - b
    );
    if (from <= highX && to >= lowX)
      bandX = [x(Math.max(from, lowX)), x(Math.min(to, highX))];
  }

  return (
    <ChartFrame
      {...frame}
      frameRef={frameRef}
      width={width}
      height={HEIGHT}
      label={label}
    >
      {band && bandX && (
        <g>
          <title>
            {band.label ?? `${formatX(band.from)} to ${formatX(band.to)}`}
          </title>
          <rect
            x={bandX[0]}
            y={TOP}
            width={Math.max(2, bandX[1] - bandX[0])}
            height={BOTTOM - TOP}
            className="fill-gryt-muted opacity-10"
          />
          {band.label && (
            <text
              x={bandX[0] + 6}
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
          {formatX(toX(v))}
        </text>
      ))}
      {series.map((line, i) => {
        const stroke = color(line, i);
        const paths = line.runs.map((run) =>
          run.map((p) => `${x(p.x).toFixed(2)},${y(p.y).toFixed(2)}`)
        );
        const last = line.points[line.points.length - 1];
        const lastText = formatValue(last.value, value, digits);
        const withValue = line.label.length + lastText.length + 1 <= endChars;
        const endX = x(last.x);
        return (
          <g key={i}>
            {paths.map((path, j) => {
              if (path.length < 2) return null;
              const run = line.runs[j];
              return (
                <g key={j}>
                  {area && (
                    <path
                      d={`M${path.join("L")}L${x(run[run.length - 1].x).toFixed(2)},${BOTTOM}L${x(run[0].x).toFixed(2)},${BOTTOM}Z`}
                      fill={stroke}
                      opacity={0.12}
                    />
                  )}
                  <polyline
                    points={path.join(" ")}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={line.highlight || !anyHighlight ? 2.5 : 1.5}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}
            {endX < width - right - 1 && (
              <line
                x1={endX + 6}
                y1={y(last.y)}
                x2={width - right + 6}
                y2={endYs[i]}
                stroke={stroke}
                strokeDasharray="2 3"
                opacity={0.6}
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
                <title>{`${line.label}, ${formatX(p.raw)}: ${formatValue(p.value, value, digits)}`}</title>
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
