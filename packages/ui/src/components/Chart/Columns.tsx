import {
  charsThatFit,
  COLUMNS_HEIGHT,
  columnsLeft,
  formatValue,
  textWidth,
  tickLabels,
  ticks,
  truncate,
  wrapLabel
} from "./chartScale";
import type { ChartValueFormat, Scale } from "./chartScale";

export interface ColumnBar {
  value: number;
  range?: readonly [number, number];
  className: string;
  title: string;
}

export interface ColumnGroup {
  label: string;
  bars: ColumnBar[];
  strong?: boolean;
}

const GAP = 4;

/** Vertical columns in groups along one axis, the label wrapped under each group and the value above each column. */
export function Columns({
  groups,
  scale,
  value,
  digits,
  width,
  top = 26
}: {
  groups: ColumnGroup[];
  scale: Scale;
  value: ChartValueFormat;
  digits: number;
  width: number;
  top?: number;
}) {
  const left = columnsLeft(scale, value);
  const bottom = COLUMNS_HEIGHT - 50;
  const slot = (width - left - 8) / Math.max(1, groups.length);
  const perGroup = Math.max(1, ...groups.map((group) => group.bars.length));
  const barWidth = Math.max(
    4,
    Math.min(48, (slot * 0.7 - GAP * (perGroup - 1)) / perGroup)
  );
  const maxChars = charsThatFit(slot - 6);
  const y = (v: number) => bottom - (v / scale.max) * (bottom - top);
  const room = perGroup === 1 ? slot - 6 : barWidth + GAP;
  const values = groups.flatMap((group) => group.bars.map((bar) => bar.value));
  const fits = (format: ChartValueFormat) =>
    values.every((v) => textWidth(formatValue(v, format, digits)) <= room);
  const shown = [value, { format: value.format }].find(fits);
  const valueText = (v: number) => (shown ? formatValue(v, shown, digits) : "");
  return (
    <g>
      <ColumnGrid scale={scale} value={value} width={width} y={y} />
      {groups.map((group, i) => {
        const cx = left + slot * (i + 0.5);
        const start = cx - (group.bars.length * (barWidth + GAP) - GAP) / 2;
        return (
          <g key={i}>
            {group.bars.map((bar, j) => {
              const mid = start + j * (barWidth + GAP) + barWidth / 2;
              const range = bar.range;
              const label = valueText(bar.value);
              return (
                <g key={j}>
                  <title>{bar.title}</title>
                  <rect
                    x={mid - barWidth / 2}
                    y={y(bar.value)}
                    width={barWidth}
                    height={bottom - y(bar.value)}
                    rx={Math.min(6, barWidth / 4)}
                    className={bar.className}
                  />
                  {range && (
                    <g className="stroke-gryt-muted" strokeWidth={1.5}>
                      <line
                        x1={mid}
                        x2={mid}
                        y1={y(range[0])}
                        y2={y(range[1])}
                      />
                      <line
                        x1={mid - 7}
                        x2={mid + 7}
                        y1={y(range[1])}
                        y2={y(range[1])}
                      />
                      {range[0] !== bar.value && (
                        <line
                          x1={mid - 7}
                          x2={mid + 7}
                          y1={y(range[0])}
                          y2={y(range[0])}
                        />
                      )}
                    </g>
                  )}
                  {label && (
                    <text
                      x={mid}
                      y={y(Math.max(bar.value, range?.[1] ?? 0)) - 8}
                      textAnchor="middle"
                      className="fill-gryt-text text-[13px] tabular-nums"
                    >
                      {label}
                    </text>
                  )}
                </g>
              );
            })}
            <text
              y={bottom + 20}
              textAnchor="middle"
              className={
                group.strong
                  ? "fill-gryt-text text-[13px] font-semibold"
                  : "fill-gryt-muted text-[13px]"
              }
            >
              {wrapLabel(group.label, maxChars).map((line, j) => (
                <tspan key={j} x={cx} dy={j ? 16 : 0}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Value gridlines and their labels for a columns chart. */
export function ColumnGrid({
  scale,
  value,
  width,
  y
}: {
  scale: Scale;
  value: ChartValueFormat;
  width: number;
  y: (value: number) => number;
}) {
  const labels = tickLabels(scale, value);
  const left = columnsLeft(scale, value);
  return (
    <g>
      {ticks(scale).map((t, i) => (
        <g key={i}>
          <line
            x1={left}
            x2={width - 8}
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
            {labels[i]}
          </text>
        </g>
      ))}
    </g>
  );
}

/** Swatches and names in one row above a chart, for series the labels don't already name. */
export function ChartLegend({
  items,
  left = 0,
  width
}: {
  items: Array<{ label: string; className?: string; color?: string }>;
  left?: number;
  width: number;
}) {
  const maxChars = charsThatFit(
    (width - left) / Math.max(1, items.length) - 24
  );
  const texts = items.map((item) => truncate(item.label, maxChars));
  const starts = texts.map((_, i) =>
    texts.slice(0, i).reduce((sum, text) => sum + 24 + textWidth(text), left)
  );
  return (
    <g>
      {items.map((item, i) => {
        const text = texts[i];
        const at = starts[i];
        return (
          <g key={i}>
            <rect
              x={at}
              y={2}
              width={12}
              height={12}
              rx={3}
              fill={item.color}
              className={item.className}
            />
            <text
              x={at + 18}
              y={8}
              dominantBaseline="middle"
              className="fill-gryt-muted text-[13px]"
            >
              {text}
            </text>
          </g>
        );
      })}
    </g>
  );
}
