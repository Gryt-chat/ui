"use client";

import { ChartFrame } from "./chartParts";
import type { ChartFrameProps } from "./chartParts";
import {
  CHART_SLOTS,
  chartColor,
  charsThatFit,
  cleanValue,
  formatValue,
  OTHER_COLOR,
  truncate
} from "./chartScale";
import type { ChartValueFormat } from "./chartScale";
import { useChartWidth } from "./useChartWidth";

export interface PieChartSlice {
  label: string;
  /** Slices at zero, below it or not finite are left out. */
  value: number;
}

export interface PieChartProps extends ChartFrameProps, ChartValueFormat {
  slices: PieChartSlice[];
  variant?: "pie" | "donut";
  /** Donut only: a figure in the hole, such as the total. */
  center?: { value: string; label?: string };
}

interface Slice extends PieChartSlice {
  color: string;
}

const PIE = 260;
const CY = PIE / 2;
const GAP = 2;
const LINE = 34;
const LEGEND_ROW = 24;
const LABEL_CHARS = 22;

function arc(
  cx: number,
  a0: number,
  a1: number,
  r: number,
  inner: number
): string {
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const p = (a: number, radius: number) =>
    `${(cx + radius * Math.cos(a)).toFixed(2)} ${(CY + radius * Math.sin(a)).toFixed(2)}`;
  if (inner <= 0)
    return `M${cx} ${CY}L${p(a0, r)}A${r} ${r} 0 ${large} 1 ${p(a1, r)}Z`;
  return `M${p(a0, r)}A${r} ${r} 0 ${large} 1 ${p(a1, r)}L${p(a1, inner)}A${inner} ${inner} 0 ${large} 0 ${p(a0, inner)}Z`;
}

const isOther = (label: string) => label.trim().toLowerCase() === "other";

function fold(slices: PieChartSlice[]): Slice[] {
  const kept = slices.flatMap((slice) => {
    const value = cleanValue(slice.value);
    return value ? [{ label: slice.label, value }] : [];
  });
  const named = kept
    .filter((slice) => !isOther(slice.label))
    .sort((a, b) => b.value - a.value);
  const keep =
    named.length <= CHART_SLOTS
      ? named.length
      : Math.min(CHART_SLOTS, named.length - 2);
  const rest = [
    ...kept.filter((slice) => isOther(slice.label)),
    ...named.slice(keep)
  ].reduce((sum, slice) => sum + slice.value, 0);
  const shown = named
    .slice(0, keep)
    .map((slice, i) => ({ ...slice, color: chartColor(i) }));
  return rest > 0
    ? [...shown, { label: "Other", value: rest, color: OTHER_COLOR }]
    : shown;
}

function share(part: number): string {
  const percent = part * 100;
  return percent > 0 && percent < 1 ? "<1%" : `${Math.round(percent)}%`;
}

function spread(ys: number[]): number[] {
  const out = [...ys];
  for (let i = 1; i < out.length; i++)
    out[i] = Math.max(out[i], out[i - 1] + LINE);
  const overflow = (out.at(-1) ?? 0) - (PIE - 24);
  if (overflow > 0)
    for (let i = out.length - 1; i >= 0; i--)
      out[i] = Math.max(24 + i * LINE, out[i] - overflow);
  return out;
}

/** Shares of one whole, largest first. Past five slices the smallest, at least two, fold into "Other". Below 480 px the names move to a list under the pie. */
export function PieChart({
  slices: given,
  variant = "donut",
  center,
  unit,
  format,
  ...frame
}: PieChartProps) {
  const [frameRef, width] = useChartWidth();
  const value = { unit, format };
  const slices = fold(given);
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const narrow = width < 480;
  const r = narrow ? 90 : 100;
  const inner = variant === "donut" ? Math.round(r * 0.62) : 0;
  const cx = width / 2;
  const pad = slices.length > 1 ? GAP / ((r + inner) / 2) : 0;

  const sweeps = slices.map((slice) => (slice.value / total) * Math.PI * 2);
  const drawn = slices.map((slice, i) => {
    const sweep = sweeps[i];
    const start = sweeps.slice(0, i).reduce((sum, s) => sum + s, -Math.PI / 2);
    const gap = sweep > pad * 3 ? pad / 2 : 0;
    const mid = start + sweep / 2;
    return {
      ...slice,
      text: share(slice.value / total),
      a0: start + gap,
      a1: start + sweep - gap,
      mid,
      right: Math.cos(mid) >= 0,
      y: CY + (r + 14) * Math.sin(mid)
    };
  });
  const placed: number[] = drawn.map((slice) => slice.y);
  for (const side of [true, false]) {
    const group = drawn
      .map((slice, i) => ({ i, y: slice.y, right: slice.right }))
      .filter((slice) => slice.right === side)
      .sort((a, b) => a.y - b.y);
    spread(group.map((slice) => slice.y)).forEach((y, j) => {
      placed[group[j].i] = y;
    });
  }
  const sideChars = Math.min(LABEL_CHARS, charsThatFit(cx - r - 48, 14));
  const listChars = Math.min(LABEL_CHARS * 2, charsThatFit(width - 90, 14));
  const height = narrow ? PIE + drawn.length * LEGEND_ROW + 8 : PIE;

  const hole = inner * 2 - 16;
  const centerSize = Math.max(
    14,
    Math.min(
      24,
      Math.floor(hole / (Math.max(1, center?.value.length ?? 1) * 0.585))
    )
  );

  const label = drawn
    .map(
      (slice) =>
        `${slice.label} ${formatValue(slice.value, value)}, ${slice.text}`
    )
    .join("; ");
  return (
    <ChartFrame
      {...frame}
      frameRef={frameRef}
      width={width}
      height={height}
      label={label}
    >
      {drawn.map((slice, i) => {
        const y = placed[i];
        const at = (radius: number) =>
          `${cx + radius * Math.cos(slice.mid)},${CY + radius * Math.sin(slice.mid)}`;
        const tx = cx + (slice.right ? 1 : -1) * (r + 40);
        const anchor = slice.right ? "start" : "end";
        return (
          <g key={i}>
            <title>{`${slice.label}: ${formatValue(slice.value, value)} (${slice.text})`}</title>
            {drawn.length === 1 ? (
              <circle
                cx={cx}
                cy={CY}
                r={inner ? (r + inner) / 2 : r}
                fill={inner ? "none" : slice.color}
                stroke={inner ? slice.color : undefined}
                strokeWidth={inner ? r - inner : undefined}
              />
            ) : (
              <path
                d={arc(cx, slice.a0, slice.a1, r, inner)}
                fill={slice.color}
              />
            )}
            {narrow ? (
              <g transform={`translate(0 ${PIE + 4 + i * LEGEND_ROW})`}>
                <rect
                  x={8}
                  y={4}
                  width={12}
                  height={12}
                  rx={3}
                  fill={slice.color}
                />
                <text
                  x={28}
                  y={10}
                  dominantBaseline="middle"
                  className="fill-gryt-text text-[14px]"
                >
                  {truncate(slice.label, listChars)}
                </text>
                <text
                  x={width - 8}
                  y={10}
                  textAnchor="end"
                  dominantBaseline="middle"
                  className="fill-gryt-muted text-[13px] tabular-nums"
                >
                  {slice.text}
                </text>
              </g>
            ) : (
              <>
                <polyline
                  points={`${at(r + 3)} ${at(r + 14)} ${tx + (slice.right ? -6 : 6)},${y}`}
                  fill="none"
                  className="stroke-gryt-muted"
                  strokeWidth={1}
                />
                <text
                  x={tx}
                  y={y - 8}
                  textAnchor={anchor}
                  dominantBaseline="middle"
                  className="fill-gryt-text text-[14px]"
                >
                  {truncate(slice.label, sideChars)}
                </text>
                <text
                  x={tx}
                  y={y + 9}
                  textAnchor={anchor}
                  dominantBaseline="middle"
                  className="fill-gryt-muted text-[13px] tabular-nums"
                >
                  {slice.text}
                </text>
              </>
            )}
          </g>
        );
      })}
      {inner > 0 && center && (
        <g textAnchor="middle">
          <text
            x={cx}
            y={center.label ? CY - 8 : CY}
            dominantBaseline="middle"
            fontSize={centerSize}
            className="fill-gryt-text font-semibold tabular-nums"
          >
            {truncate(center.value, charsThatFit(hole, centerSize))}
          </text>
          {center.label && (
            <text
              x={cx}
              y={CY + 16}
              dominantBaseline="middle"
              className="fill-gryt-muted text-[12px]"
            >
              {truncate(center.label, charsThatFit(hole, 12))}
            </text>
          )}
        </g>
      )}
    </ChartFrame>
  );
}
