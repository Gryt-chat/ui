import { ChartFrame, ValueAxis } from "./chartParts";
import type { ChartFrameProps } from "./chartParts";
import { formatValue, niceScale, textWidth, ticks, WIDTH } from "./chartScale";
import type { ChartValueFormat } from "./chartScale";

export interface BarChartRow {
  label: string;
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

const ROW = 34;
const BAR = 24;
const GROUP = 78;

function whiskerRange(row: BarChartRow): [number, number] | undefined {
  if (row.whisker === undefined) return undefined;
  return typeof row.whisker === "number"
    ? [row.value, row.whisker]
    : [row.whisker[0], row.whisker[1]];
}

function describe(rows: BarChartRow[], value: ChartValueFormat): string {
  return rows
    .map((row) => {
      const range = whiskerRange(row);
      const spread = range
        ? ` (${formatValue(range[0], value)} to ${formatValue(range[1], value)})`
        : "";
      return `${row.label} ${formatValue(row.value, value)}${spread}`;
    })
    .join("; ");
}

/** One bar per row, value written at the end. Horizontal by default, with the labels on the left. */
export function BarChart({
  rows: given,
  orientation = "horizontal",
  sort,
  unit,
  format,
  ...frame
}: BarChartProps) {
  const value = { unit, format };
  const rows = sort
    ? [...given].sort((a, b) =>
        sort === "ascending" ? a.value - b.value : b.value - a.value
      )
    : given;
  const scale = niceScale(
    Math.max(
      0,
      ...rows.map((row) => Math.max(row.value, whiskerRange(row)?.[1] ?? 0))
    )
  );
  const anyHighlight = rows.some((row) => row.highlight);
  const strong = (row: BarChartRow) => row.highlight || !anyHighlight;
  const label = describe(rows, value);

  if (orientation === "vertical") {
    const height = 260;
    const left = Math.max(
      48,
      ...ticks(scale).map((t) => textWidth(formatValue(t, value)) + 12)
    );
    const top = 26;
    const bottom = height - 36;
    const slot = (WIDTH - left - 8) / Math.max(1, rows.length);
    const width = Math.min(48, slot * 0.6);
    const y = (v: number) =>
      bottom - (Math.max(0, v) / scale.max) * (bottom - top);
    return (
      <ChartFrame {...frame} height={height} label={label}>
        {ticks(scale).map((t) => (
          <g key={t}>
            <line
              x1={left}
              x2={WIDTH - 8}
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
              {formatValue(t, value)}
            </text>
          </g>
        ))}
        {rows.map((row, i) => {
          const cx = left + slot * (i + 0.5);
          const range = whiskerRange(row);
          return (
            <g key={row.label}>
              <title>{`${row.label}: ${formatValue(row.value, value)}`}</title>
              <rect
                x={cx - width / 2}
                y={y(row.value)}
                width={width}
                height={bottom - y(row.value)}
                rx={6}
                className={
                  strong(row)
                    ? "fill-gryt-accent"
                    : "fill-gryt-muted opacity-45"
                }
              />
              {range && (
                <g className="stroke-gryt-muted" strokeWidth={1.5}>
                  <line x1={cx} x2={cx} y1={y(range[0])} y2={y(range[1])} />
                  <line
                    x1={cx - 7}
                    x2={cx + 7}
                    y1={y(range[1])}
                    y2={y(range[1])}
                  />
                  {range[0] !== row.value && (
                    <line
                      x1={cx - 7}
                      x2={cx + 7}
                      y1={y(range[0])}
                      y2={y(range[0])}
                    />
                  )}
                </g>
              )}
              <text
                x={cx}
                y={y(Math.max(row.value, range?.[1] ?? 0)) - 8}
                textAnchor="middle"
                className="fill-gryt-text text-[13px] tabular-nums"
              >
                {formatValue(row.value, value)}
              </text>
              <text
                x={cx}
                y={bottom + 20}
                textAnchor="middle"
                className={
                  strong(row) && anyHighlight
                    ? "fill-gryt-text text-[13px] font-semibold"
                    : "fill-gryt-muted text-[13px]"
                }
              >
                {row.label}
              </text>
            </g>
          );
        })}
      </ChartFrame>
    );
  }

  const left = Math.min(
    260,
    Math.max(80, ...rows.map((row) => row.label.length * 8 + 20))
  );
  const right = Math.max(
    70,
    ...rows.map((row) => textWidth(formatValue(row.value, value)) + 16)
  );
  const height = rows.length * ROW + 30;
  const x = (v: number) =>
    left + (Math.max(0, v) / scale.max) * (WIDTH - left - right);
  return (
    <ChartFrame {...frame} height={height} label={label}>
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
        const range = whiskerRange(row);
        return (
          <g key={row.label}>
            <title>{`${row.label}: ${formatValue(row.value, value)}`}</title>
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
              {row.label}
            </text>
            <rect
              x={left}
              y={y}
              width={x(row.value) - left}
              height={BAR}
              rx={6}
              className={
                strong(row) ? "fill-gryt-accent" : "fill-gryt-muted opacity-45"
              }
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
              {formatValue(row.value, value)}
            </text>
          </g>
        );
      })}
    </ChartFrame>
  );
}

export interface PairedBarChartRow {
  label: string;
  before: number;
  after: number;
}

export interface PairedBarChartProps extends ChartFrameProps, ChartValueFormat {
  rows: PairedBarChartRow[];
  /** Names written in front of each value. */
  labels?: readonly [before: string, after: string];
}

/** Before and after for each row, the row's label written above its pair and the new one in the accent. */
export function PairedBarChart({
  rows,
  labels = ["Before", "After"],
  unit,
  format,
  ...frame
}: PairedBarChartProps) {
  const value = { unit, format };
  const scale = niceScale(
    Math.max(0, ...rows.flatMap((row) => [row.before, row.after]))
  );
  const left = 20;
  const right = Math.max(
    70,
    ...rows.flatMap((row) =>
      [row.before, row.after].map(
        (v, i) => textWidth(`${labels[i]} ${formatValue(v, value)}`) + 20
      )
    )
  );
  const height = rows.length * GROUP + 30;
  const x = (v: number) =>
    left + (Math.max(0, v) / scale.max) * (WIDTH - left - right);
  const label = rows
    .map(
      (row) =>
        `${row.label}: ${labels[0]} ${formatValue(row.before, value)}, ${labels[1]} ${formatValue(row.after, value)}`
    )
    .join("; ");
  return (
    <ChartFrame {...frame} height={height} label={label}>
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
          <g key={row.label}>
            <text x={left} y={y + 10} className="fill-gryt-muted text-[14px]">
              {row.label}
            </text>
            {[row.before, row.after].map((v, j) => (
              <g key={labels[j]}>
                <title>{`${row.label}, ${labels[j]}: ${formatValue(v, value)}`}</title>
                <rect
                  x={left}
                  y={y + 18 + j * 26}
                  width={x(v) - left}
                  height={22}
                  rx={5}
                  className={
                    j ? "fill-gryt-accent" : "fill-gryt-muted opacity-45"
                  }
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
                    {formatValue(v, value)}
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
