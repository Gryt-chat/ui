"use client";

import { ChartFrame } from "./chartParts";
import type { ChartFrameProps } from "./chartParts";
import {
  charsThatFit,
  cleanValue,
  formatValue,
  niceScale,
  spreadLabels,
  textWidth,
  truncate,
  valueDigits
} from "./chartScale";
import type { ChartValueFormat } from "./chartScale";
import { useChartWidth } from "./useChartWidth";

export interface SlopeChartRow {
  label: string;
  /** A row where either side isn't finite is left out. A negative value is drawn at 0 but written as it is. */
  before: number;
  after: number;
  /** Drawn in the accent, with the rest in grey. With none highlighted every line is accent. */
  highlight?: boolean;
}

export interface SlopeChartProps extends ChartFrameProps, ChartValueFormat {
  rows: SlopeChartRow[];
  /** Written over the two sides. */
  labels?: readonly [before: string, after: string];
}

const HEIGHT = 280;
const TOP = 44;
const BOTTOM = HEIGHT - 14;
const GAP = 20;

/** Each row as a line from its old value on the left to its new one on the right, named at both ends. */
export function SlopeChart({
  rows: given,
  labels = ["Before", "After"],
  unit,
  format,
  ...frame
}: SlopeChartProps) {
  const [frameRef, width] = useChartWidth();
  const value = { unit, format };
  const rows = given.flatMap((row) => {
    const pair = [cleanValue(row.before), cleanValue(row.after)];
    if (pair[0] === undefined || pair[1] === undefined) return [];
    return [
      {
        label: row.label,
        highlight: row.highlight,
        drawn: [pair[0], pair[1]],
        real: [row.before, row.after]
      }
    ];
  });
  const scale = niceScale(Math.max(0, ...rows.flatMap((row) => row.drawn)));
  const digits = valueDigits(scale);
  const text = (v: number) => formatValue(v, value, digits);
  const anyHighlight = rows.some((row) => row.highlight);
  const strong = (row: (typeof rows)[number]) =>
    !anyHighlight || Boolean(row.highlight);

  const side = Math.min(
    width * 0.36,
    Math.max(
      72,
      ...rows.flatMap((row) =>
        row.real.map((v) => textWidth(`${row.label} ${text(v)}`) + 20)
      ),
      ...labels.map((name) => textWidth(name, 13) + 12)
    )
  );
  const x1 = side;
  const x2 = width - side;
  const y = (v: number) => BOTTOM - (v / scale.max) * (BOTTOM - TOP);
  const ends = [0, 1].map((j) =>
    spreadLabels(
      rows.map((row) => y(row.drawn[j])),
      TOP,
      BOTTOM,
      GAP
    )
  );
  const fit = charsThatFit(side - 14);
  const name = (label: string, v: number) =>
    truncate(label, Math.max(3, fit - text(v).length - 1));
  const label = rows
    .map(
      (row) =>
        `${row.label}: ${labels[0]} ${text(row.real[0])}, ${labels[1]} ${text(row.real[1])}`
    )
    .join("; ");

  return (
    <ChartFrame
      {...frame}
      frameRef={frameRef}
      width={width}
      height={HEIGHT}
      label={label}
    >
      {[x1, x2].map((at, j) => (
        <g key={j}>
          <line
            x1={at}
            x2={at}
            y1={TOP - 10}
            y2={BOTTOM}
            className="stroke-gryt-border"
          />
          <text
            x={at}
            y={TOP - 24}
            textAnchor={j ? "start" : "end"}
            className="fill-gryt-muted text-[13px] font-semibold"
          >
            {truncate(labels[j], charsThatFit(side - 8, 13))}
          </text>
        </g>
      ))}
      {rows.map((row, i) => {
        const isStrong = strong(row);
        const stroke = isStrong
          ? "var(--gryt-chart-accent)"
          : "var(--gryt-chart-muted)";
        const nameClass = isStrong
          ? "fill-gryt-text font-semibold"
          : "fill-gryt-muted";
        return (
          <g key={i}>
            <line
              x1={x1}
              y1={y(row.drawn[0])}
              x2={x2}
              y2={y(row.drawn[1])}
              stroke={stroke}
              strokeWidth={isStrong ? 2.5 : 1.5}
              strokeLinecap="round"
            />
            {[x1, x2].map((at, j) => (
              <circle key={j} cx={at} cy={y(row.drawn[j])} r={4} fill={stroke}>
                <title>{`${row.label}, ${labels[j]}: ${text(row.real[j])}`}</title>
              </circle>
            ))}
            <text
              x={x1 - 10}
              y={ends[0][i]}
              textAnchor="end"
              dominantBaseline="middle"
              className="text-[13px] tabular-nums"
            >
              <tspan className={nameClass}>
                {name(row.label, row.real[0])}
              </tspan>
              <tspan dx={6} className="fill-gryt-muted">
                {text(row.real[0])}
              </tspan>
            </text>
            <text
              x={x2 + 10}
              y={ends[1][i]}
              dominantBaseline="middle"
              className="text-[13px] tabular-nums"
            >
              <tspan className="fill-gryt-muted">{text(row.real[1])}</tspan>
              <tspan dx={6} className={nameClass}>
                {name(row.label, row.real[1])}
              </tspan>
            </text>
          </g>
        );
      })}
    </ChartFrame>
  );
}
