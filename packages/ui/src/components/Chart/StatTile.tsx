import { PiCheckCircleFill, PiWarningCircleFill } from "../../icons/icons";
import { cn } from "../utils/cn";
import { formatValue, PLACEHOLDER_TEXT } from "./chartScale";
import type { ChartValueFormat } from "./chartScale";
import { Sparkline } from "./Sparkline";

export interface StatTileProps extends ChartValueFormat {
  /** Sentence case, no colon. */
  label: string;
  value: number;
  /** The old number. Adds "448 → 56 MB" under the value and works out the change. */
  before?: number;
  /** Which way is good. Marks the change green with a check or red with a warning, and says better or worse to screen readers; without it the change stays grey. */
  better?: "lower" | "higher";
  /** Replaces the worked-out change, as in "84% smaller". */
  delta?: string;
  /** Oldest first, drawn as a sparkline under the figures. */
  trend?: number[];
  /** Puts a dashed "example data" band at the top, like the charts. */
  placeholder?: boolean;
  className?: string;
}

function change(before: number, value: number): number | undefined {
  if (before === 0) return undefined;
  return ((value - before) / Math.abs(before)) * 100;
}

function percent(p: number): string {
  if (p === 0) return "no change";
  const size = p < 0 && p > -100 ? Math.min(99, Math.abs(p)) : Math.abs(p);
  const text = formatValue(size, { unit: "%" }, size < 10 ? 1 : 0);
  return `${text} ${p < 0 ? "lower" : "higher"}`;
}

/** One number with its label, and optionally where it came from and a trend. */
export function StatTile({
  label,
  value,
  before,
  better,
  delta,
  trend,
  unit,
  format,
  placeholder = false,
  className
}: StatTileProps) {
  const finite = Number.isFinite(value);
  const old =
    finite && before !== undefined && Number.isFinite(before)
      ? before
      : undefined;
  const p = old === undefined ? undefined : change(old, value);
  const deltaText = finite
    ? (delta ?? (p === undefined ? undefined : percent(p)))
    : undefined;
  const good =
    p === undefined || better === undefined || p === 0
      ? undefined
      : p < 0 === (better === "lower");
  let verdict: string | undefined;
  if (good !== undefined) verdict = good ? "better" : "worse";
  const withUnit = (v: number) => formatValue(v, { unit, format });
  const against =
    deltaText !== undefined && (delta !== undefined || p !== 0)
      ? "than"
      : "from";
  const compared = [
    deltaText,
    old !== undefined && `${against} ${withUnit(old)}`
  ]
    .filter(Boolean)
    .join(" ");
  const said = [
    `${label}: ${finite ? withUnit(value) : "no data"}`,
    compared,
    verdict
  ]
    .filter(Boolean)
    .join(", ");
  const spoken = placeholder ? `${PLACEHOLDER_TEXT}. ${said}` : said;
  const points = trend?.filter(Number.isFinite) ?? [];
  return (
    <div
      role="group"
      className={cn(
        "gryt-stat-tile flex flex-col gap-1 rounded-(--gryt-radius-surface) border border-gryt-border bg-gryt-surface p-4",
        className
      )}
    >
      <span className="sr-only">{spoken}</span>
      {placeholder && (
        <span
          aria-hidden
          className="mb-1 rounded-md border border-dashed border-(--gryt-chart-placeholder) bg-gryt-danger-3 px-2 py-1 text-center text-xs font-bold text-gryt-danger-11 uppercase"
        >
          {PLACEHOLDER_TEXT}
        </span>
      )}
      <span aria-hidden className="text-sm text-gryt-muted">
        {label}
      </span>
      <span aria-hidden className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-3xl font-semibold text-gryt-text tabular-nums">
          {finite ? formatValue(value, { format }) : "–"}
          {unit === "%" && finite && "%"}
        </span>
        {unit && unit !== "%" && finite && (
          <span className="text-base text-gryt-muted">{unit}</span>
        )}
        {deltaText && (
          <span
            className={cn(
              "text-sm font-semibold tabular-nums",
              good === undefined && "text-gryt-muted",
              good === true && "text-gryt-success-11",
              good === false && "text-gryt-danger-11"
            )}
          >
            {good === true && (
              <PiCheckCircleFill
                aria-hidden
                className="mr-1 inline align-[-0.125em]"
              />
            )}
            {good === false && (
              <PiWarningCircleFill
                aria-hidden
                className="mr-1 inline align-[-0.125em]"
              />
            )}
            {deltaText}
          </span>
        )}
      </span>
      {old !== undefined && (
        <span aria-hidden className="text-sm text-gryt-muted tabular-nums">
          {formatValue(old, { format })} → {withUnit(value)}
        </span>
      )}
      {points.length > 0 && (
        <Sparkline
          values={points}
          label={`${label} trend`}
          unit={unit}
          format={format}
          placeholder={placeholder}
          width={160}
          className="mt-1"
        />
      )}
    </div>
  );
}
