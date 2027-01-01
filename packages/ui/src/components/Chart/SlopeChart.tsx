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
const GAP = 20;
const PAD = 16;
const SMALL = 11;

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

  const values = rows.flatMap((row) => row.real.map(text));
  const side = Math.max(
    Math.min(
      width * 0.36,
      Math.max(
        72,
        ...rows.flatMap((row) =>
          row.real.map((v) => textWidth(`${row.label} ${text(v)}`) + PAD + 10)
        ),
        ...labels.map((name) => textWidth(name, 13) + 12)
      )
    ),
    Math.min(
      width * 0.45,
      Math.max(0, ...values.map((v) => textWidth(v, SMALL) + PAD + 4))
    )
  );
  const x1 = side;
  const x2 = width - side;
  const bottom = Math.max(HEIGHT - 14, TOP + (rows.length - 1) * GAP);
  const height = bottom + 14;
  const y = (v: number) => bottom - (v / scale.max) * (bottom - TOP);
  const ends = [0, 1].map((j) =>
    spreadLabels(
      rows.map((row) => y(row.drawn[j])),
      TOP,
      bottom,
      GAP
    )
  );
  const room = side - PAD - 4;
  // Cuts the name to what's left beside the value, shrinking to 11px first if the value alone won't fit.
  const fitted = (label: string, v: number) => {
    const words = text(v);
    const size = textWidth(words) <= room ? 13 : SMALL;
    const chars = charsThatFit(room - textWidth(words, size) - 6, size);
    const name =
      room - textWidth(words, size) - 6 >= textWidth("ab…", size)
        ? truncate(label, chars)
        : "";
    return { words, size, name };
  };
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
      height={height}
      label={label}
    >
      {[x1, x2].map((at, j) => (
        <g key={j}>
          <line
            x1={at}
            x2={at}
            y1={TOP - 10}
            y2={bottom}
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
            {[x1, x2].map((at, j) => {
              const dot = y(row.drawn[j]);
              const to = ends[j][i];
              const out = j ? 1 : -1;
              const { words, size, name: cut } = fitted(row.label, row.real[j]);
              const nameSpan = (key: string, dx?: number) =>
                cut && (
                  <tspan
                    key={key}
                    dx={dx}
                    unicodeBidi="isolate"
                    className={nameClass}
                  >
                    {cut}
                  </tspan>
                );
              const valueSpan = (dx?: number) => (
                <tspan key="v" dx={dx} className="fill-gryt-muted">
                  {words}
                </tspan>
              );
              return (
                <g key={`l${String(j)}`}>
                  {Math.abs(to - dot) > 2 && (
                    <line
                      x1={at + out * 6}
                      y1={dot}
                      x2={at + out * (PAD - 3)}
                      y2={to}
                      className="stroke-gryt-muted"
                      strokeWidth={1}
                    />
                  )}
                  <text
                    x={at + out * PAD}
                    y={to}
                    textAnchor={j ? "start" : "end"}
                    dominantBaseline="middle"
                    className={`${size === 13 ? "text-[13px]" : "text-[11px]"} tabular-nums`}
                  >
                    {j
                      ? [valueSpan(), nameSpan("n", 6)]
                      : [nameSpan("n"), valueSpan(cut ? 6 : undefined)]}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </ChartFrame>
  );
}
