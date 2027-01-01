import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "../utils/cn";
import {
  formatValue,
  PLACEHOLDER_TEXT,
  stepDecimals,
  textWidth,
  ticks
} from "./chartScale";
import type { ChartValueFormat, Scale } from "./chartScale";

export interface ChartFrameProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "title" | "children"
> {
  title: string;
  /** Written after the title, under the chart. */
  caption?: ReactNode;
  /** Figure number, written in front of the title. */
  figure?: number;
  /** Stamps the chart and its caption as made-up numbers, for a draft. */
  placeholder?: boolean;
}

const STAMP = 44;

export function ChartFrame({
  title,
  caption,
  figure,
  placeholder,
  width,
  height,
  label,
  frameRef,
  children,
  className,
  ...props
}: ChartFrameProps & {
  width: number;
  height: number;
  label: string;
  frameRef: Ref<HTMLElement>;
  children: ReactNode;
}) {
  const name = [
    placeholder && `${PLACEHOLDER_TEXT}.`,
    label ? `${title}: ${label}` : title
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <figure
      ref={frameRef}
      className={cn(
        "gryt-chart m-0 flex w-full min-w-0 flex-col gap-2",
        className
      )}
      {...props}
    >
      <svg
        viewBox={`0 0 ${width} ${height + (placeholder ? STAMP : 0)}`}
        role="img"
        aria-label={name}
        className="block h-auto w-full font-sans"
      >
        {placeholder && (
          <g>
            <rect
              x={1}
              y={1}
              width={width - 2}
              height={STAMP - 12}
              rx={8}
              className="fill-gryt-danger-3 stroke-gryt-danger"
              strokeDasharray="6 4"
            />
            <text
              x={width / 2}
              y={1 + (STAMP - 12) / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              className={cn(
                "fill-gryt-danger-11 font-bold tracking-[0.06em] uppercase",
                width < 480 ? "text-[12px]" : "text-[15px]"
              )}
            >
              {PLACEHOLDER_TEXT}
            </text>
          </g>
        )}
        <g transform={placeholder ? `translate(0 ${STAMP})` : undefined}>
          {children}
        </g>
      </svg>
      <figcaption className="text-sm text-gryt-muted">
        {placeholder && (
          <strong className="mr-1.5 rounded-(--gryt-radius-full) bg-gryt-danger px-2 py-0.5 text-xs text-gryt-on-danger">
            {PLACEHOLDER_TEXT}
          </strong>
        )}
        {figure !== undefined && (
          <strong className="text-gryt-text">{`Figure ${figure}: `}</strong>
        )}
        <strong className="text-gryt-text">
          {/[.!?]$/.test(title) ? title : `${title}.`}
        </strong>
        {caption && <> {caption}</>}
      </figcaption>
    </figure>
  );
}

export function ValueAxis({
  scale,
  x,
  top,
  bottom,
  value
}: {
  scale: Scale;
  x: (value: number) => number;
  top: number;
  bottom: number;
  value: ChartValueFormat;
}) {
  const digits = stepDecimals(scale.step);
  const all = ticks(scale);
  const widest = Math.max(
    ...all.map((t) => textWidth(formatValue(t, value, digits), 12) + 10)
  );
  const every = Math.max(1, Math.ceil(widest / (x(scale.step) - x(0) || 1)));
  return (
    <g>
      {all.map((t, i) => (
        <g key={i}>
          <line
            x1={x(t)}
            x2={x(t)}
            y1={top}
            y2={bottom}
            className="stroke-gryt-border"
          />
          {i % every === 0 && (
            <text
              x={x(t)}
              y={bottom + 16}
              textAnchor="middle"
              className="fill-gryt-muted text-[12px] tabular-nums"
            >
              {formatValue(t, value, digits)}
            </text>
          )}
        </g>
      ))}
    </g>
  );
}
