import { ChartFrame } from "./chartParts";
import type { ChartFrameProps } from "./chartParts";
import { CHART_SLOTS, chartColor, formatValue, WIDTH } from "./chartScale";
import type { ChartValueFormat } from "./chartScale";

export interface PieChartSlice {
  label: string;
  value: number;
}

export interface PieChartProps extends ChartFrameProps, ChartValueFormat {
  slices: PieChartSlice[];
  variant?: "pie" | "donut";
  /** Donut only: a figure in the hole, such as the total. */
  center?: { value: string; label?: string };
}

const HEIGHT = 260;
const CX = WIDTH / 2;
const CY = HEIGHT / 2;
const R = 100;
const GAP = 2;
const LINE = 34;

function point(angle: number, radius: number): [number, number] {
  return [CX + radius * Math.cos(angle), CY + radius * Math.sin(angle)];
}

function arc(a0: number, a1: number, r: number, inner: number): string {
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const p = (a: number, radius: number) =>
    point(a, radius)
      .map((n) => n.toFixed(2))
      .join(" ");
  if (inner <= 0)
    return `M${CX} ${CY}L${p(a0, r)}A${r} ${r} 0 ${large} 1 ${p(a1, r)}Z`;
  return `M${p(a0, r)}A${r} ${r} 0 ${large} 1 ${p(a1, r)}L${p(a1, inner)}A${inner} ${inner} 0 ${large} 0 ${p(a0, inner)}Z`;
}

function fold(slices: PieChartSlice[]): PieChartSlice[] {
  const kept = slices.filter((slice) => slice.value > 0);
  if (kept.length <= CHART_SLOTS + 1) return kept;
  const rest = kept
    .slice(CHART_SLOTS)
    .reduce((sum, slice) => sum + slice.value, 0);
  return [...kept.slice(0, CHART_SLOTS), { label: "Other", value: rest }];
}

function share(part: number): string {
  const percent = part * 100;
  return percent > 0 && percent < 1 ? "<1%" : `${Math.round(percent)}%`;
}

// Pushes labels on one side apart so none overlap, then back inside the drawing.
function spread(ys: number[]): number[] {
  const out = [...ys];
  for (let i = 1; i < out.length; i++)
    out[i] = Math.max(out[i], out[i - 1] + LINE);
  const overflow = (out.at(-1) ?? 0) - (HEIGHT - 24);
  if (overflow > 0)
    for (let i = out.length - 1; i >= 0; i--)
      out[i] = Math.max(24, out[i] - overflow);
  return out;
}

/** Shares of one whole, each slice named beside it. Past five slices the rest fold into "Other". */
export function PieChart({
  slices: given,
  variant = "donut",
  center,
  unit,
  format,
  ...frame
}: PieChartProps) {
  const value = { unit, format };
  const slices = fold(given);
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const inner = variant === "donut" ? 62 : 0;
  const pad = slices.length > 1 ? GAP / ((R + inner) / 2) : 0;

  const sweeps = slices.map((slice) => (slice.value / total) * Math.PI * 2);
  const drawn = slices.map((slice, i) => {
    const sweep = sweeps[i];
    const a0 = sweeps.slice(0, i).reduce((sum, s) => sum + s, -Math.PI / 2);
    const mid = a0 + sweep / 2;
    return {
      ...slice,
      color: chartColor(i),
      a0: a0 + pad / 2,
      a1: a0 + sweep - pad / 2,
      mid,
      right: Math.cos(mid) >= 0,
      y: point(mid, R + 14)[1]
    };
  });
  const placed = new Map<string, number>();
  for (const side of [true, false]) {
    const group = drawn
      .filter((slice) => slice.right === side)
      .sort((a, b) => a.y - b.y);
    spread(group.map((slice) => slice.y)).forEach((y, i) =>
      placed.set(group[i].label, y)
    );
  }

  const label = drawn
    .map(
      (slice) =>
        `${slice.label} ${formatValue(slice.value, value)}, ${share(slice.value / total)}`
    )
    .join("; ");
  return (
    <ChartFrame {...frame} height={HEIGHT} label={label}>
      {drawn.map((slice) => {
        const y = placed.get(slice.label) ?? slice.y;
        const [ex, ey] = point(slice.mid, R + 14);
        const tx = CX + (slice.right ? 1 : -1) * (R + 40);
        return (
          <g key={slice.label}>
            <title>{`${slice.label}: ${formatValue(slice.value, value)} (${share(slice.value / total)})`}</title>
            {drawn.length === 1 ? (
              <circle
                cx={CX}
                cy={CY}
                r={inner ? (R + inner) / 2 : R}
                fill={inner ? "none" : slice.color}
                stroke={inner ? slice.color : undefined}
                strokeWidth={inner ? R - inner : undefined}
              />
            ) : (
              <path d={arc(slice.a0, slice.a1, R, inner)} fill={slice.color} />
            )}
            <polyline
              points={`${point(slice.mid, R + 3).join(",")} ${ex},${ey} ${tx + (slice.right ? -6 : 6)},${y}`}
              fill="none"
              className="stroke-gryt-muted"
              strokeWidth={1}
            />
            <text
              x={tx}
              y={y - 8}
              textAnchor={slice.right ? "start" : "end"}
              dominantBaseline="middle"
              className="fill-gryt-text text-[14px]"
            >
              {slice.label}
            </text>
            <text
              x={tx}
              y={y + 9}
              textAnchor={slice.right ? "start" : "end"}
              dominantBaseline="middle"
              className="fill-gryt-muted text-[13px] tabular-nums"
            >
              {share(slice.value / total)}
            </text>
          </g>
        );
      })}
      {inner > 0 && center && (
        <g textAnchor="middle">
          <text
            x={CX}
            y={center.label ? CY - 8 : CY}
            dominantBaseline="middle"
            className="fill-gryt-text text-[24px] font-semibold tabular-nums"
          >
            {center.value}
          </text>
          {center.label && (
            <text
              x={CX}
              y={CY + 16}
              dominantBaseline="middle"
              className="fill-gryt-muted text-[12px]"
            >
              {center.label}
            </text>
          )}
        </g>
      )}
    </ChartFrame>
  );
}
