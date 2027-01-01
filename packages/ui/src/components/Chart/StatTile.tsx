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
  /** Which way is good. Colours the change green or red; without it the change stays grey. */
  better?: "lower" | "higher";
  /** Replaces the worked-out change, as in "5× faster". */
  delta?: string;
  /** Oldest first, drawn as a sparkline under the figures. */
  trend?: number[];
  placeholder?: boolean;
  className?: string;
}

const MINUS = "\u2212";

function change(before: number, value: number): number | undefined {
  if (!Number.isFinite(before) || !Number.isFinite(value) || before === 0)
    return undefined;
  return ((value - before) / Math.abs(before)) * 100;
}

function percent(p: number): string {
  const size = Math.abs(p);
  const text = formatValue(size, { unit: "%" }, size < 10 ? 1 : 0);
  if (text === "0%") return text;
  return `${p < 0 ? MINUS : "+"}${text}`;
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
  const shown = finite ? formatValue(value, { format }) : "–";
  const p = before === undefined ? undefined : change(before, value);
  const deltaText = delta ?? (p === undefined ? undefined : percent(p));
  const good =
    p === undefined || better === undefined || p === 0
      ? undefined
      : p < 0 === (better === "lower");
  const withUnit = (v: number) => formatValue(v, { unit, format });
  const said = [
    `${label}: ${finite ? withUnit(value) : "no data"}`,
    deltaText &&
      (p === undefined
        ? deltaText
        : `${deltaText} from ${withUnit(before ?? 0)}`)
  ]
    .filter(Boolean)
    .join(", ");
  const spoken = placeholder ? `${PLACEHOLDER_TEXT}. ${said}` : said;
  return (
    <div
      role="group"
      aria-label={spoken}
      className={cn(
        "gryt-stat-tile flex flex-col gap-1 rounded-(--gryt-radius-surface) border border-gryt-border bg-gryt-surface p-4",
        placeholder && "border-dashed border-gryt-danger",
        className
      )}
    >
      {placeholder && (
        <span className="mb-1 self-start rounded-full bg-gryt-danger-3 px-2 py-0.5 text-xs font-semibold text-gryt-danger-11 uppercase">
          {PLACEHOLDER_TEXT}
        </span>
      )}
      <span className="text-sm text-gryt-muted">{label}</span>
      <span className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-3xl font-semibold text-gryt-text tabular-nums">
          {shown}
        </span>
        {unit && finite && (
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
            {deltaText}
          </span>
        )}
      </span>
      {before !== undefined && Number.isFinite(before) && finite && (
        <span className="text-sm text-gryt-muted tabular-nums">
          {formatValue(before, { format })} → {withUnit(value)}
        </span>
      )}
      {trend && trend.length > 0 && (
        <Sparkline
          values={trend}
          label={`${label} trend`}
          unit={unit}
          format={format}
          width={160}
          className="mt-1"
        />
      )}
    </div>
  );
}
