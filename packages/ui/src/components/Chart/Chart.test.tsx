import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BarChart, PairedBarChart } from "./BarChart";
import {
  chartColor,
  formatValue,
  niceScale,
  OTHER_COLOR,
  spreadLabels,
  textWidth,
  stepDecimals,
  ticks,
  wrapLabel
} from "./chartScale";
import { DotPlot } from "./DotPlot";
import { DumbbellChart } from "./DumbbellChart";
import { Histogram } from "./Histogram";
import { LineChart } from "./LineChart";
import { PieChart } from "./PieChart";
import { SlopeChart } from "./SlopeChart";
import { Sparkline } from "./Sparkline";
import { StackedBarChart } from "./StackedBarChart";
import { StatTile } from "./StatTile";
import { Timeline } from "./Timeline";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function atWidth(width: number) {
  vi.stubGlobal(
    "ResizeObserver",
    class FakeObserver implements ResizeObserver {
      constructor(private readonly callback: ResizeObserverCallback) {}
      observe() {
        const entry = { contentRect: { width } } as ResizeObserverEntry;
        this.callback([entry], this);
      }
      unobserve() {}
      disconnect() {}
    }
  );
}

const valueSpans = (container: HTMLElement) =>
  [...container.querySelectorAll("text.text-\\[13px\\].tabular-nums")].map(
    (t) => {
      const x = Number(t.getAttribute("x"));
      const half = textWidth(t.textContent ?? "") / 2;
      return { text: t.textContent ?? "", from: x - half, to: x + half };
    }
  );

const tickTexts = (container: HTMLElement) =>
  [...container.querySelectorAll("text.text-\\[12px\\]")].map(
    (t) => t.textContent
  );

const memory = [
  { label: "Electron", value: 448 },
  { label: "Rust", value: 56, whisker: 61, highlight: true }
];

describe("BarChart", () => {
  it("names the chart with every number, unit included", () => {
    render(<BarChart title="Idle memory" unit="MB" rows={memory} />);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Idle memory: Electron 448 MB; Rust 56 MB (56 MB to 61 MB)"
    );
    expect(screen.getByText("448 MB")).toBeInTheDocument();
    expect(screen.getByText("100 MB")).toBeInTheDocument();
  });

  it("writes the figure number and title under the chart", () => {
    const { container } = render(
      <BarChart
        title="Idle memory"
        caption="Task Manager, five minutes in."
        figure={3}
        rows={memory}
      />
    );
    expect(container.querySelector("figcaption")).toHaveTextContent(
      "Figure 3: Idle memory. Task Manager, five minutes in."
    );
  });

  it("puts the highlighted row in the accent and the rest in grey", () => {
    const { container } = render(
      <BarChart title="Idle memory" rows={memory} />
    );
    const bars = [...container.querySelectorAll("rect")].map((bar) =>
      bar.getAttribute("class")
    );
    expect(bars).toEqual([
      "fill-(--gryt-chart-muted)",
      "fill-(--gryt-chart-accent)"
    ]);
  });

  it("sorts only when asked", () => {
    const rows = [
      { label: "B", value: 2 },
      { label: "A", value: 1 }
    ];
    const order = (sort?: "ascending") =>
      [
        ...render(
          <BarChart title="t" rows={rows} sort={sort} />
        ).container.querySelectorAll("g > title")
      ].map((t) => t.textContent);
    expect(order()).toEqual(["B: 2", "A: 1"]);
    expect(order("ascending")).toEqual(["A: 1", "B: 2"]);
  });

  it("draws bars sideways when horizontal", () => {
    const { container } = render(
      <BarChart
        title="Startup"
        unit="s"
        orientation="horizontal"
        rows={[{ label: "Cold", value: 1.4 }]}
      />
    );
    expect(screen.getByText("1.4 s")).toBeInTheDocument();
    expect(screen.getByText("Cold")).toHaveAttribute("text-anchor", "end");
    expect(container.querySelector("tspan")).toBeNull();
  });

  it("stamps placeholder numbers on the chart and the name, not the caption", () => {
    const { container } = render(
      <BarChart title="CPU in a call" unit="%" placeholder rows={memory} />
    );
    expect(
      container.querySelectorAll("svg text.fill-gryt-danger-11")
    ).toHaveLength(1);
    expect(container.querySelector("rect[stroke-dasharray]")).toHaveClass(
      "stroke-(--gryt-chart-placeholder)"
    );
    expect(container.querySelector("figcaption")).not.toHaveTextContent(
      "Example data"
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      expect.stringMatching(
        /^Example data, not measured yet\. CPU in a call: Electron 448%/
      )
    );
  });

  it("renders on the server", () => {
    expect(
      renderToString(<BarChart title="Idle memory" unit="MB" rows={memory} />)
    ).toContain("448 MB");
  });
});

const legendShift = (container: HTMLElement) => {
  const swatches = [...container.querySelectorAll("rect")].filter(
    (r) => r.getAttribute("width") === "12"
  );
  const legendRows = new Set(swatches.map((r) => r.getAttribute("y"))).size;
  const moved = container.querySelector('g[transform^="translate(0 "]');
  const shift = Number(
    /translate\(0 ([\d.]+)\)/.exec(moved?.getAttribute("transform") ?? "")?.[1]
  );
  return { legendRows, shift };
};

describe("BarChart with awkward data", () => {
  it("writes a negative as it is at the end of a sideways bar", () => {
    render(
      <BarChart
        title="t"
        orientation="horizontal"
        rows={[
          { label: "a", value: -20 },
          { label: "b", value: 5 }
        ]}
      />
    );
    expect(screen.getByText("\u221220")).toBeInTheDocument();
  });

  it("writes a paired negative on the chart, in columns and sideways", () => {
    const { unmount } = render(
      <PairedBarChart title="t" rows={[{ label: "a", before: -2, after: 3 }]} />
    );
    expect(screen.getByText("\u22122")).toBeInTheDocument();
    unmount();
    render(
      <PairedBarChart
        title="t"
        orientation="horizontal"
        rows={[{ label: "a", before: -2, after: 3 }]}
      />
    );
    expect(screen.getByText("\u22122")).toBeInTheDocument();
  });

  it("measures column labels by the value written, not the one drawn", () => {
    atWidth(320);
    const { container } = render(
      <BarChart
        title="t"
        rows={[
          { label: "a", value: -123456789 },
          ...Array.from({ length: 7 }, (_, i) => ({
            label: `r${String(i)}`,
            value: 1
          }))
        ]}
      />
    );
    const written = [...container.querySelectorAll("text")].map(
      (t) => t.textContent
    );
    expect(written).not.toContain("\u2212123,456,789");
  });

  it("moves the plot down by the height of a wrapped legend", () => {
    atWidth(320);
    const { container } = render(
      <PairedBarChart
        title="t"
        labels={["Old desktop app, idle", "New desktop app, idle"]}
        rows={[{ label: "a", before: 2, after: 3 }]}
      />
    );
    const { legendRows, shift } = legendShift(container);
    expect(legendRows).toBeGreaterThan(1);
    expect(shift).toBe(24 + 22 * (legendRows - 1));
  });

  it("gives ticks enough decimals to tell them apart", () => {
    const { container } = render(
      <BarChart
        title="Update install"
        unit="s"
        rows={[
          { label: "Old", value: 1.1 },
          { label: "New", value: 0.8 }
        ]}
      />
    );
    const labels = tickTexts(container);
    expect(labels).toEqual([
      "0 s",
      "0.25 s",
      "0.5 s",
      "0.75 s",
      "1 s",
      "1.25 s"
    ]);
    expect(screen.getByText("1.1 s")).toBeInTheDocument();
    expect(screen.getByText("0.8 s")).toBeInTheDocument();
  });

  it("leaves out values that aren't finite, and draws negatives at zero but writes them", () => {
    const { container } = render(
      <BarChart
        title="t"
        rows={[
          { label: "a", value: Number.NaN },
          { label: "b", value: Number.POSITIVE_INFINITY },
          { label: "c", value: -20 },
          { label: "d", value: 5, whisker: Number.NaN }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName("t: c \u221220; d 5");
    expect(screen.getByText("\u221220")).toBeInTheDocument();
    const bars = [...container.querySelectorAll("rect")];
    expect(bars[0].getAttribute("height")).toBe("0");
  });

  it("writes a paired negative as it is", () => {
    render(
      <PairedBarChart title="t" rows={[{ label: "a", before: -2, after: 3 }]} />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: a: Before \u22122, After 3"
    );
  });

  it("reads a reversed whisker pair low to high and fits it in the scale", () => {
    const { container } = render(
      <BarChart
        title="t"
        rows={[{ label: "a", value: 40, whisker: [130, 30] }]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName("t: a 40 (30 to 130)");
    expect(container.querySelector("g > title")).toHaveTextContent(
      "a: 40 (30 to 130)"
    );
    expect(tickTexts(container).at(-1)).toBe("150");
  });

  it("names an empty chart by its title alone", () => {
    render(<BarChart title="Nothing yet" rows={[]} />);
    expect(screen.getByRole("img")).toHaveAccessibleName("Nothing yet");
  });

  it("keys rows by position, so two with the same label both draw", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = render(
      <BarChart
        title="t"
        rows={[
          { label: "a", value: 1 },
          { label: "a", value: 2 }
        ]}
      />
    );
    expect(container.querySelectorAll("rect")).toHaveLength(2);
    expect(error).not.toHaveBeenCalled();
  });

  it("cuts a long row label with an ellipsis and keeps it whole in the title", () => {
    const long = "A very long label that goes on and on past the side";
    const { container } = render(
      <BarChart
        title="t"
        orientation="horizontal"
        rows={[{ label: long, value: 1 }]}
      />
    );
    expect(screen.getByText(/…$/)).toBeInTheDocument();
    expect(container.querySelector("g > title")).toHaveTextContent(long);
  });

  it("wraps column labels to two lines that fit their slot", () => {
    const rows = Array.from({ length: 7 }, (_, i) => ({
      label: `Discord (Electron) ${i}`,
      value: i + 1
    }));
    const { container } = render(<BarChart title="t" rows={rows} />);
    const labels = [...container.querySelectorAll("text")].filter((text) =>
      text.querySelector("tspan")
    );
    expect(labels).toHaveLength(7);
    for (const label of labels) {
      const lines = [...label.querySelectorAll("tspan")].map(
        (t) => t.textContent ?? ""
      );
      expect(lines.length).toBeLessThanOrEqual(2);
      for (const line of lines) expect(line.length).toBeLessThanOrEqual(10);
    }
    expect(container.querySelector("g > title")).toHaveTextContent(
      "Discord (Electron) 0: 1"
    );
  });

  it("lays out at the container's own width on a narrow screen", () => {
    atWidth(360);
    const { container } = render(<BarChart title="t" rows={memory} />);
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toMatch(
      /^0 0 360 /
    );
  });

  it("drops the values above columns when they would overlap", () => {
    atWidth(320);
    for (const [count, base, unit] of [
      [10, 440.5, "ms"],
      [6, 1234.5, "MB"]
    ] as const) {
      const rows = Array.from({ length: count }, (_, i) => ({
        label: `Row ${i}`,
        value: base + i
      }));
      const { container, unmount } = render(
        <BarChart title="t" unit={unit} rows={rows} />
      );
      const spans = valueSpans(container);
      for (let i = 1; i < spans.length; i++)
        expect(spans[i].from).toBeGreaterThanOrEqual(spans[i - 1].to);
      unmount();
    }
  });

  it("writes a small value that isn't zero as less than the last digit", () => {
    render(
      <BarChart
        title="t"
        unit="MB"
        rows={[
          { label: "a", value: 448 },
          { label: "b", value: 0.04 }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: a 448 MB; b <0.1 MB"
    );
    expect(formatValue(0, { unit: "MB" })).toBe("0 MB");
  });

  it("survives values at the ends of what a number can hold", () => {
    for (const value of [1.7e308, 5e-324]) {
      const { container, unmount } = render(
        <BarChart title="t" rows={[{ label: "a", value }]} />
      );
      expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
      unmount();
    }
  });

  it("writes ticks without a custom format that would repeat them", () => {
    const { container } = render(
      <BarChart
        title="t"
        format={(v) => Math.round(v).toString()}
        rows={[{ label: "a", value: 1.2 }]}
      />
    );
    const labels = tickTexts(container);
    expect(new Set(labels).size).toBe(labels.length);
  });
});

describe("PairedBarChart", () => {
  it("shows both sides' values or neither", () => {
    atWidth(320);
    const { container } = render(
      <PairedBarChart
        title="t"
        unit="MB"
        rows={Array.from({ length: 5 }, (_, i) => ({
          label: `Case ${i}`,
          before: 448 + i,
          after: 56 + i
        }))}
      />
    );
    const shown = valueSpans(container).filter((span) => span.text);
    expect([0, 10]).toContain(shown.length);
    for (let i = 1; i < shown.length; i++)
      expect(shown[i].from).toBeGreaterThanOrEqual(shown[i - 1].to);
  });

  it("starts the legend where the plot starts", () => {
    const { container } = render(
      <PairedBarChart
        title="t"
        rows={[{ label: "Idle", before: 448, after: 56 }]}
      />
    );
    expect(
      Number(container.querySelector("rect")?.getAttribute("x"))
    ).toBeGreaterThan(30);
  });

  it("leaves out a pair with a side that isn't finite", () => {
    render(
      <PairedBarChart
        title="t"
        rows={[
          { label: "a", before: Number.NaN, after: 1 },
          { label: "b", before: 2, after: 1 }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: b: Before 2, After 1"
    );
  });

  it("draws each pair as two columns under a legend", () => {
    const { container } = render(
      <PairedBarChart
        title="Memory"
        unit="MB"
        labels={["Gryt 1", "Gryt 2"]}
        rows={[
          { label: "Idle", before: 448, after: 56 },
          { label: "In a call", before: 612, after: 88 }
        ]}
      />
    );
    const bars = [...container.querySelectorAll("g > title")].map(
      (t) => t.textContent
    );
    expect(bars).toEqual([
      "Idle, Gryt 1: 448 MB",
      "Idle, Gryt 2: 56 MB",
      "In a call, Gryt 1: 612 MB",
      "In a call, Gryt 2: 88 MB"
    ]);
    expect(screen.getByText("Gryt 1")).toBeInTheDocument();
    expect(screen.getByText("Gryt 2")).toBeInTheDocument();
  });

  it("writes the names beside the bars when horizontal", () => {
    render(
      <PairedBarChart
        title="Memory"
        orientation="horizontal"
        rows={[{ label: "Idle", before: 448, after: 56 }]}
      />
    );
    expect(screen.getAllByText("Before")).toHaveLength(1);
    expect(screen.getByText("448")).toBeInTheDocument();
  });

  it("names both sides of every pair", () => {
    render(
      <PairedBarChart
        title="Memory"
        unit="MB"
        labels={["Gryt 1", "Gryt 2"]}
        rows={[{ label: "In a call", before: 612, after: 88 }]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Memory: In a call: Gryt 1 612 MB, Gryt 2 88 MB"
    );
  });
});

describe("PieChart", () => {
  it("labels each slice with its share", () => {
    render(
      <PieChart
        title="Install size"
        unit="MB"
        slices={[
          { label: "Engine", value: 30 },
          { label: "Assets", value: 10 }
        ]}
      />
    );
    expect(screen.getByText("75%")).toBeInTheDocument();
    expect(screen.getByText("25%")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Install size: Engine 30 MB, 75%; Assets 10 MB, 25%"
    );
  });

  it("folds the smallest slices past five into Other", () => {
    const slices = ["a", "b", "c", "d", "e", "f", "g"].map((label, i) => ({
      label,
      value: 10 - i
    }));
    render(<PieChart title="t" slices={slices} />);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      expect.stringMatching(/; e 6, 12%; Other 9, 18%$/)
    );
  });

  it("sorts before folding, so a big slice late in the list keeps its name", () => {
    const { container } = render(
      <PieChart
        title="t"
        slices={[1, 1, 1, 1, 90, 1].map((value, i) => ({
          label: `s${i}`,
          value
        }))}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      expect.stringMatching(/^t: s4 90, 95%;/)
    );
    expect(screen.getByText("Other")).toBeInTheDocument();
    const fills = [...container.querySelectorAll("path")].map((p) =>
      p.getAttribute("fill")
    );
    expect(fills[0]).toContain("--gryt-chart-1");
    expect(fills.filter((f) => f?.includes("neutral"))).toHaveLength(1);
    expect(fills.at(-1)).toContain("neutral");
  });

  it("gives every real slice a palette colour when there are five", () => {
    const { container } = render(
      <PieChart
        title="t"
        slices={[5, 4, 3, 2, 1].map((value, i) => ({ label: `s${i}`, value }))}
      />
    );
    const fills = [...container.querySelectorAll("path")].map((p) =>
      p.getAttribute("fill")
    );
    expect(fills.every((f) => f?.includes("--gryt-chart-"))).toBe(true);
  });

  it("leaves out slices that aren't finite or positive", () => {
    render(
      <PieChart
        title="t"
        slices={[
          { label: "a", value: Number.NaN },
          { label: "b", value: -3 },
          { label: "c", value: Number.POSITIVE_INFINITY },
          { label: "d", value: 2 },
          { label: "e", value: 2 }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: d 2, 50%; e 2, 50%"
    );
  });

  it("draws a whole ring for a single slice", () => {
    const { container } = render(
      <PieChart title="t" slices={[{ label: "All", value: 3 }]} />
    );
    expect(container.querySelector("path")).toBeNull();
    expect(container.querySelector("circle")).toHaveAttribute("fill", "none");
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("keeps a thin slice the right way round", () => {
    const { container } = render(
      <PieChart
        title="t"
        slices={[
          { label: "big", value: 10000 },
          { label: "tiny", value: 1 }
        ]}
      />
    );
    const d = container.querySelectorAll("path")[1].getAttribute("d") ?? "";
    const n = (d.match(/-?[\d.]+/g) ?? []).map(Number);
    const [sx, sy, ex, ey] = [n[0] - 320, n[1] - 130, n[7] - 320, n[8] - 130];
    expect(sx * ey - sy * ex).toBeGreaterThan(0);
    expect(screen.getByText("<1%")).toBeInTheDocument();
  });

  it("folds only when Other would hold at least two slices", () => {
    render(
      <PieChart
        title="t"
        slices={[6, 5, 4, 3, 2, 1].map((value, i) => ({
          label: `s${i}`,
          value
        }))}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      expect.stringMatching(/; s3 3, 14%; Other 3, 14%$/)
    );
  });

  it("adds a slice named Other to the fold rather than writing it twice", () => {
    const { container } = render(
      <PieChart
        title="t"
        slices={[
          { label: "Other", value: 9 },
          ...[10, 8, 7, 6, 5, 4, 3].map((value, i) => ({
            label: `s${i}`,
            value
          }))
        ]}
      />
    );
    expect(screen.getAllByText("Other")).toHaveLength(1);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      expect.stringMatching(/; s4 5, 10%; Other 16, 31%$/)
    );
    const other = [...container.querySelectorAll("g > title")].find((t) =>
      t.textContent?.startsWith("Other:")
    );
    expect(
      other?.parentElement?.querySelector("path")?.getAttribute("fill")
    ).toContain("neutral");
  });

  it("shrinks a long figure to fit the donut's hole", () => {
    const { container } = render(
      <PieChart
        title="t"
        center={{ value: "1,234.5 MB", label: "in total on every machine" }}
        slices={[{ label: "a", value: 1 }]}
      />
    );
    const figure = screen.getByText("1,234.5 MB");
    const size = Number(figure.getAttribute("font-size"));
    expect(size).toBeLessThan(24);
    expect(textWidth("1,234.5 MB", size)).toBeLessThanOrEqual(124);
    const caption =
      [...container.querySelectorAll("text")].at(-1)?.textContent ?? "";
    expect(textWidth(caption, 12)).toBeLessThanOrEqual(124);
  });

  it("cuts a long slice name and keeps it whole in the title", () => {
    const long = "Translations for every language we ship";
    const { container } = render(
      <PieChart
        title="t"
        slices={[
          { label: long, value: 1 },
          { label: "b", value: 1 }
        ]}
      />
    );
    expect(screen.getByText(/…$/).textContent?.length).toBeLessThanOrEqual(22);
    expect(container.querySelector("g > title")).toHaveTextContent(long);
  });

  it("lists the names under the pie on a narrow screen", () => {
    vi.stubGlobal(
      "ResizeObserver",
      class FakeObserver implements ResizeObserver {
        constructor(private readonly callback: ResizeObserverCallback) {}
        observe() {
          const entry = { contentRect: { width: 340 } } as ResizeObserverEntry;
          this.callback([entry], this);
        }
        unobserve() {}
        disconnect() {}
      }
    );
    const { container } = render(
      <PieChart
        title="t"
        slices={[
          { label: "a", value: 2 },
          { label: "b", value: 1 }
        ]}
      />
    );
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe(
      "0 0 340 316"
    );
    expect(container.querySelector("polyline")).toBeNull();
  });

  it("writes a figure in the donut's hole", () => {
    render(
      <PieChart
        title="t"
        center={{ value: "92 MB", label: "total" }}
        slices={[{ label: "a", value: 1 }]}
      />
    );
    expect(screen.getByText("92 MB")).toBeInTheDocument();
  });
});

describe("chart scale and values", () => {
  it("rounds the axis to a step that reads well", () => {
    expect(niceScale(56.25)).toEqual({ max: 60, step: 20 });
    expect(niceScale(448)).toEqual({ max: 500, step: 100 });
    expect(niceScale(0)).toEqual({ max: 1, step: 1 });
  });

  it("never rounds two ticks to the same label", () => {
    for (const top of [1.2, 0.12, 3e-7, 7, 448, 123456]) {
      const scale = niceScale(top);
      const labels = ticks(scale).map((t) =>
        formatValue(t, {}, stepDecimals(scale.step))
      );
      expect(new Set(labels).size).toBe(labels.length);
    }
    expect(niceScale(0.12)).toEqual({ max: 0.125, step: 0.025 });
  });

  it("wraps into two lines and ends the second with an ellipsis", () => {
    expect(wrapLabel("Discord (Electron)", 10)).toEqual([
      "Discord",
      "(Electron)"
    ]);
    expect(wrapLabel("one two three four five", 7)).toEqual([
      "one two",
      "three…"
    ]);
  });

  it("puts a unit after the number, with no space before a percent", () => {
    expect(formatValue(1234.56, { unit: "kbps" })).toBe("1,234.6 kbps");
    expect(formatValue(12, { unit: "%" })).toBe("12%");
    expect(formatValue(0.5, { unit: "s", format: (v) => v.toFixed(2) })).toBe(
      "0.50 s"
    );
  });
});

describe("StatTile", () => {
  const tileName = () =>
    screen.getByRole("group").querySelector(":scope > .sr-only");
  const changeText = (container: HTMLElement) =>
    container.querySelector(".text-sm.font-semibold")?.textContent;

  it("shows the change as a direction and tells screen readers which way is better", () => {
    const { container } = render(
      <StatTile
        label="Windows download"
        value={25}
        unit="MB"
        before={155}
        better="lower"
      />
    );
    expect(tileName()?.textContent).toBe(
      "Windows download: 25 MB, 84% lower than 155 MB, better"
    );
    expect(screen.getByText("155 → 25 MB")).toBeInTheDocument();
    expect(changeText(container)).toBe("84% lower");
    const change = container.querySelector(".text-gryt-success-11");
    expect(change?.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("marks a change for the worse in red with an icon, and stays grey and plain without a direction", () => {
    const { container, rerender } = render(
      <StatTile label="CPU" value={12} unit="%" before={8} better="lower" />
    );
    expect(tileName()?.textContent).toBe("CPU: 12%, 50% higher than 8%, worse");
    const worse = container.querySelector(".text-gryt-danger-11");
    expect(worse).toHaveTextContent(/^50% higher$/);
    expect(worse?.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    rerender(<StatTile label="CPU" value={12} unit="%" before={8} />);
    expect(tileName()?.textContent).toBe("CPU: 12%, 50% higher than 8%");
    const plain = container.querySelector(".text-gryt-muted.font-semibold");
    expect(plain).toHaveTextContent(/^50% higher$/);
    expect(plain?.querySelector("svg")).toBeNull();
  });

  it("writes a percent unit against the number", () => {
    const { container } = render(<StatTile label="CPU" value={12} unit="%" />);
    expect(screen.getByText("12%")).toBeInTheDocument();
    const spans = [...container.querySelectorAll("span")].map(
      (s) => s.textContent
    );
    expect(spans).not.toContain("%");
  });

  it("writes no change in grey with no verdict", () => {
    const { container } = render(
      <StatTile label="t" value={5} before={5} better="lower" />
    );
    expect(changeText(container)).toBe("no change");
    const plain = container.querySelector(".text-gryt-muted.font-semibold");
    expect(plain).not.toBeNull();
    expect(plain?.querySelector("svg")).toBeNull();
    expect(tileName()?.textContent).toBe("t: 5, no change from 5");
  });

  it("measures the change against the size of a negative old number", () => {
    render(<StatTile label="t" value={-5} before={-10} better="higher" />);
    expect(tileName()?.textContent).toBe(
      "t: \u22125, 50% higher than \u221210, better"
    );
  });

  it("keeps a decimal on small changes and never rounds a real drop to 100%", () => {
    const { rerender } = render(
      <StatTile label="t" value={103.4} before={100} />
    );
    expect(tileName()?.textContent).toBe("t: 103.4, 3.4% higher than 100");
    rerender(<StatTile label="t" value={0.2} before={1000} />);
    expect(tileName()?.textContent).toBe("t: 0.2, 99% lower than 1,000");
  });

  it("gives no change from zero but still says the old number", () => {
    const { container } = render(
      <StatTile label="t" value={5} before={0} unit="MB" />
    );
    expect(tileName()?.textContent).toBe("t: 5 MB, from 0 MB");
    expect(changeText(container)).toBeUndefined();
    expect(screen.getByText("0 → 5 MB")).toBeInTheDocument();
  });

  it("takes a written delta instead, but not for a number that isn't finite", () => {
    const { rerender } = render(
      <StatTile
        label="t"
        value={25}
        unit="MB"
        before={155}
        better="lower"
        delta="84% smaller"
      />
    );
    expect(tileName()?.textContent).toBe(
      "t: 25 MB, 84% smaller than 155 MB, better"
    );
    expect(screen.getByText("84% smaller")).toHaveClass("text-gryt-success-11");
    rerender(<StatTile label="t" value={Number.NaN} delta="84% smaller" />);
    expect(tileName()?.textContent).toBe("t: no data");
    expect(screen.queryByText("84% smaller")).toBeNull();
  });

  it("treats an empty delta as no change text", () => {
    const { container } = render(
      <StatTile label="t" value={25} unit="MB" before={155} delta="" />
    );
    expect(tileName()?.textContent).toBe("t: 25 MB, from 155 MB");
    expect(changeText(container)).toBeUndefined();
  });

  it("ignores an old number that isn't finite", () => {
    render(<StatTile label="t" value={5} unit="MB" before={Number.NaN} />);
    expect(tileName()?.textContent).toBe("t: 5 MB");
    expect(screen.queryByText(/→/)).toBeNull();
  });

  it("shows a dash for a number that isn't finite", () => {
    render(<StatTile label="t" value={Number.NaN} unit="MB" before={10} />);
    expect(screen.getByText("–")).toBeInTheDocument();
    expect(tileName()?.textContent).toBe("t: no data");
  });

  it("reads the whole tile from one hidden sentence, with the visible text hidden from readers", () => {
    const { container } = render(
      <StatTile label="t" value={5} before={10} placeholder trend={[1, 2]} />
    );
    const spans = [
      ...container.querySelectorAll(".gryt-stat-tile > span:not(.sr-only)")
    ];
    expect(spans.length).toBeGreaterThan(2);
    expect(
      spans.every((span) => span.getAttribute("aria-hidden") === "true")
    ).toBe(true);
    expect(screen.getByRole("group")).not.toHaveAttribute("aria-label");
    expect(
      screen.getByText(/^Example data, not measured yet\. t: 5/)
    ).toHaveClass("sr-only");
    expect(screen.getByRole("img")).toBeInTheDocument();
  });

  it("marks example numbers with the same band as the charts, and its sparkline too", () => {
    const { container } = render(
      <StatTile label="t" value={1} placeholder trend={[1, 2]} />
    );
    expect(tileName()?.textContent).toBe(
      "Example data, not measured yet. t: 1"
    );
    const band = container.querySelector(".border-dashed");
    expect(band).toHaveTextContent("Example data, not measured yet");
    expect(band).toHaveClass(
      "bg-gryt-danger-3",
      "text-gryt-danger-11",
      "border-(--gryt-chart-placeholder)"
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Example data, not measured yet. t trend: 1, 2"
    );
  });

  it("draws a trend under the figures, and none when no value is finite", () => {
    const { container, rerender } = render(
      <StatTile label="Latency" value={18} unit="ms" trend={[31, 24, 18]} />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Latency trend: 31 ms, 24 ms, 18 ms"
    );
    rerender(<StatTile label="Latency" value={18} trend={[Number.NaN]} />);
    expect(container.querySelector("svg")).toBeNull();
  });
});

describe("Sparkline", () => {
  it("reads out every value and leaves out ones that aren't finite", () => {
    const { container } = render(
      <Sparkline label="Memory" unit="MB" values={[61, Number.NaN, 58, 56]} />
    );
    const name = "Memory: 61 MB, 58 MB, 56 MB";
    expect(screen.getByRole("img")).toHaveAccessibleName(name);
    expect(container.querySelector("title")).toHaveTextContent(name);
    const points = container.querySelector("polyline")?.getAttribute("points");
    expect(points?.split(" ")).toHaveLength(3);
    expect(container.querySelector("circle")).toHaveClass(
      "fill-(--gryt-chart-accent)"
    );
  });

  it("names values with enough digits to tell them apart", () => {
    const { rerender } = render(
      <Sparkline label="t" values={[0.01, 0.02, 0.03]} />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName("t: 0.01, 0.02, 0.03");
    rerender(<Sparkline label="t" values={[100, 100.01]} />);
    expect(screen.getByRole("img")).toHaveAccessibleName("t: 100, 100.01");
  });

  it("puts the highest value at the top, the lowest at the bottom, and the dot on the last", () => {
    const { container } = render(
      <Sparkline label="t" values={[1, 3, 2]} height={32} />
    );
    const ys = (
      container.querySelector("polyline")?.getAttribute("points") ?? ""
    )
      .split(" ")
      .map((p) => Number(p.split(",")[1]));
    expect(ys).toEqual([29, 3, 16]);
    expect(container.querySelector("circle")).toHaveAttribute("cy", "16");
  });

  it("draws a flat series through the middle, and one value as a dot", () => {
    const { container, rerender } = render(
      <Sparkline label="t" values={[5, 5]} />
    );
    expect(container.querySelector("polyline")?.getAttribute("points")).toBe(
      "3.00,16.00 117.00,16.00"
    );
    rerender(<Sparkline label="t" values={[5]} />);
    expect(container.querySelector("polyline")).toBeNull();
    expect(container.querySelector("circle")).toHaveAttribute("cx", "60");
  });

  it("survives values at the ends of what a number can hold", () => {
    const { container } = render(
      <Sparkline label="t" values={[-1e308, 1e308, 5e-324]} />
    );
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
  });

  it("names an empty line as having no data, and takes a placeholder prefix", () => {
    const { rerender } = render(<Sparkline label="t" values={[Number.NaN]} />);
    expect(screen.getByRole("img")).toHaveAccessibleName("t: no data");
    rerender(<Sparkline label="t" values={[1]} placeholder />);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Example data, not measured yet. t: 1"
    );
    expect(document.querySelector("rect[stroke-dasharray]")).toHaveClass(
      "stroke-(--gryt-chart-placeholder)"
    );
  });

  it("fills under the line when asked, and renders on the server", () => {
    expect(
      renderToString(<Sparkline label="t" area values={[1, 2]} />)
    ).toContain("<path");
    expect(
      renderToString(<Sparkline label="t" values={[1, 2]} />)
    ).not.toContain("<path");
  });
});

describe("LineChart", () => {
  const memoryLines = [
    {
      label: "Old",
      points: [
        { x: 0, y: 448 },
        { x: 10, y: 495 },
        { x: 20, y: 530 }
      ]
    },
    {
      label: "New",
      highlight: true,
      points: [
        { x: 0, y: 56 },
        { x: 10, y: 59 },
        { x: 20, y: 61 }
      ]
    }
  ];

  it("names every point of every line", () => {
    render(
      <LineChart
        title="Memory"
        unit="MB"
        formatX={(x) => `${String(x)} min`}
        series={memoryLines}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Memory: Old: 0 min 448 MB, 10 min 495 MB, 20 min 530 MB; New: 0 min 56 MB, 10 min 59 MB, 20 min 61 MB"
    );
  });

  it("writes each line's name and last value at its right end", () => {
    const { container } = render(
      <LineChart title="Memory" unit="MB" series={memoryLines} />
    );
    const ends = [...container.querySelectorAll("text")]
      .filter((t) => t.querySelector("tspan"))
      .map((t) => t.textContent);
    expect(ends).toEqual(["Old530 MB", "New61 MB"]);
  });

  it("drops the end value before cutting a name on a narrow chart", () => {
    atWidth(320);
    const { container } = render(
      <LineChart
        title="t"
        unit="MB"
        series={memoryLines.map((line) => ({
          ...line,
          label: `${line.label} desktop app`
        }))}
      />
    );
    const ends = [...container.querySelectorAll("text")]
      .filter((t) => t.querySelector("tspan"))
      .map((t) => t.textContent ?? "");
    for (const end of ends) expect(end).not.toMatch(/MB/);
    expect(container.querySelector("circle > title")).toHaveTextContent(
      "Old desktop app, 0: 448 MB"
    );
  });

  it("puts the highlighted line in the accent and the rest in grey", () => {
    const { container } = render(<LineChart title="t" series={memoryLines} />);
    const strokes = [...container.querySelectorAll("polyline")].map((p) =>
      p.getAttribute("stroke")
    );
    expect(strokes).toEqual([
      "var(--gryt-chart-muted)",
      "var(--gryt-chart-accent)"
    ]);
  });

  it("gives each line a chart colour when none is highlighted", () => {
    const { container } = render(
      <LineChart
        title="t"
        series={memoryLines.map(({ label, points }) => ({ label, points }))}
      />
    );
    const strokes = [...container.querySelectorAll("polyline")].map((p) =>
      p.getAttribute("stroke")
    );
    expect(strokes[0]).toContain("--gryt-chart-1");
    expect(strokes[1]).toContain("--gryt-chart-2");
  });

  it("puts a title on every point", () => {
    const { container } = render(
      <LineChart title="t" unit="MB" series={memoryLines} />
    );
    expect(container.querySelectorAll("circle > title")).toHaveLength(6);
    expect(container.querySelector("circle > title")).toHaveTextContent(
      "Old, 0: 448 MB"
    );
  });

  it("writes dates as month and day, and shades a band", () => {
    const { container } = render(
      <LineChart
        title="t"
        band={{
          from: new Date("2027-01-02"),
          to: new Date("2027-01-03"),
          label: "Launch"
        }}
        series={[
          {
            label: "Messages",
            points: [1, 2, 3].map((d) => ({
              x: new Date(Date.UTC(2027, 0, d)),
              y: d * 100
            }))
          }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: Messages: Jan 1 100, Jan 2 200, Jan 3 300"
    );
    expect(container.querySelector("rect.opacity-10 + text")).toHaveTextContent(
      "Launch"
    );
  });

  it("leaves out points that aren't finite and lines with none left", () => {
    render(
      <LineChart
        title="t"
        series={[
          {
            label: "a",
            points: [
              { x: 0, y: 1 },
              { x: 1, y: Number.NaN },
              { x: Number.POSITIVE_INFINITY, y: 3 },
              { x: 2, y: -4 }
            ]
          },
          { label: "b", points: [{ x: 0, y: Number.NaN }] }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: a: 0 1, 2 \u22124"
    );
  });

  it("keeps end labels apart when the lines finish close together", () => {
    const { container } = render(
      <LineChart
        title="t"
        series={["a", "b", "c"].map((label, i) => ({
          label,
          points: [
            { x: 0, y: 10 },
            { x: 1, y: 50 + i * 0.1 }
          ]
        }))}
      />
    );
    const ys = [...container.querySelectorAll("text")]
      .filter((t) => t.querySelector("tspan"))
      .map((t) => Number(t.getAttribute("y")))
      .sort((a, b) => a - b);
    for (let i = 1; i < ys.length; i++)
      expect(ys[i] - ys[i - 1]).toBeGreaterThanOrEqual(30);
  });

  it("fills under the lines with area, and renders on the server", () => {
    const html = renderToString(
      <LineChart title="t" area series={memoryLines} />
    );
    expect(html.match(/<path/g)).toHaveLength(2);
  });

  const endLabels = (container: HTMLElement) =>
    [...container.querySelectorAll("text")].filter((t) =>
      t.querySelector("tspan")
    );
  const xTickText = (container: HTMLElement) =>
    [...container.querySelectorAll('text[y="250"]')].map((t) => t.textContent);

  it("writes date ticks as dates and hands a formatX a Date", () => {
    const days = [1, 2, 3].map((d) => ({
      x: new Date(Date.UTC(2027, 0, d)),
      y: d
    }));
    const { container, rerender } = render(
      <LineChart title="t" series={[{ label: "a", points: days }]} />
    );
    expect(xTickText(container)).toEqual(["Jan 1", "Jan 2", "Jan 3"]);
    rerender(
      <LineChart
        title="t"
        formatX={(x) => (x as Date).toISOString().slice(0, 10)}
        series={[{ label: "a", points: days }]}
      />
    );
    expect(xTickText(container)).toEqual([
      "2027-01-01",
      "2027-01-02",
      "2027-01-03"
    ]);
  });

  it("thins x ticks to fit and keeps the last one", () => {
    atWidth(320);
    const points = Array.from({ length: 40 }, (_, i) => ({ x: i, y: i }));
    const { container } = render(
      <LineChart title="t" series={[{ label: "a", points }]} />
    );
    const shown = xTickText(container);
    expect(shown.length).toBeLessThan(40);
    expect(shown.length).toBeGreaterThan(1);
    expect(shown.at(-1)).toBe("39");
  });

  it("sorts points by x, so the end label is the rightmost point", () => {
    const { container } = render(
      <LineChart
        title="t"
        series={[
          {
            label: "a",
            points: [
              { x: 2, y: 30 },
              { x: 0, y: 10 },
              { x: 1, y: 20 }
            ]
          }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: a: 0 10, 1 20, 2 30"
    );
    expect(endLabels(container)[0]).toHaveTextContent("a30");
    const xs = (
      container.querySelector("polyline")?.getAttribute("points") ?? ""
    )
      .split(" ")
      .map((p) => Number(p.split(",")[0]));
    expect(xs).toEqual([...xs].sort((a, b) => a - b));
  });

  it("breaks the line at a value that isn't finite", () => {
    const { container } = render(
      <LineChart
        title="t"
        series={[
          {
            label: "a",
            points: [0, 1, 2, 3, 4].map((x) => ({
              x,
              y: x === 2 ? Number.NaN : x + 1
            }))
          }
        ]}
      />
    );
    const lines = container.querySelectorAll("polyline");
    expect(lines).toHaveLength(2);
    expect(lines[0].getAttribute("points")?.split(" ")).toHaveLength(2);
  });

  it("draws a dashed leader from a line that ends early to its label", () => {
    const { container } = render(
      <LineChart
        title="t"
        series={[
          { label: "long", points: [0, 1, 2].map((x) => ({ x, y: 5 })) },
          { label: "short", points: [0, 1].map((x) => ({ x, y: 9 })) }
        ]}
      />
    );
    const leaders = container.querySelectorAll("line[stroke-dasharray]");
    expect(leaders).toHaveLength(1);
    expect(Number(leaders[0].getAttribute("x1"))).toBeLessThan(
      Number(leaders[0].getAttribute("x2"))
    );
  });

  it("writes the real value in text while drawing it at the edge", () => {
    render(
      <LineChart
        title="t"
        series={[
          {
            label: "a",
            points: [
              { x: 0, y: -4 },
              { x: 1, y: 1.7e308 }
            ]
          }
        ]}
      />
    );
    const name = screen.getByRole("img").getAttribute("aria-label") ?? "";
    expect(name).toContain("0 \u22124");
    expect(name).not.toContain("1e+300");
    expect(name).toMatch(/170,000/);
  });

  it("survives x values at the ends of what a number can hold", () => {
    const { container } = render(
      <LineChart
        title="t"
        band={{ from: -1e308, to: 1e308 }}
        series={[
          {
            label: "a",
            points: [
              { x: -1e308, y: 1 },
              { x: 1e308, y: 2 }
            ]
          }
        ]}
      />
    );
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
  });

  it("leaves out points whose x is a different kind from the first", () => {
    render(
      <LineChart
        title="t"
        series={[
          {
            label: "a",
            points: [
              { x: 0, y: 1 },
              { x: new Date(Date.UTC(2027, 0, 1)), y: 2 },
              { x: 1, y: 3 }
            ]
          }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName("t: a: 0 1, 1 3");
  });

  it("keeps every end label on the canvas when there are many lines", () => {
    const { container } = render(
      <LineChart
        title="t"
        series={Array.from({ length: 12 }, (_, i) => ({
          label: `s${String(i)}`,
          points: [
            { x: 0, y: 1 },
            { x: 1, y: 1 }
          ]
        }))}
      />
    );
    const ys = endLabels(container)
      .map((t) => Number(t.getAttribute("y")))
      .sort((a, b) => a - b);
    expect(ys).toHaveLength(12);
    expect(ys[0]).toBeGreaterThanOrEqual(16);
    expect(ys.at(-1)).toBeLessThanOrEqual(232);
    for (let i = 1; i < ys.length; i++)
      expect(ys[i] - ys[i - 1]).toBeGreaterThanOrEqual(14);
  });

  it("pushes end labels back up when they'd run off the bottom", () => {
    const { container } = render(
      <LineChart
        title="t"
        series={["a", "b", "c"].map((label) => ({
          label,
          points: [
            { x: 0, y: 100 },
            { x: 1, y: 0 }
          ]
        }))}
      />
    );
    const ys = endLabels(container)
      .map((t) => Number(t.getAttribute("y")))
      .sort((a, b) => a - b);
    expect(ys).toEqual([172, 202, 232]);
  });

  it("clips a band to the data and skips one outside it", () => {
    const points = [10, 20, 30].map((x) => ({ x, y: x }));
    const { container, rerender } = render(
      <LineChart
        title="t"
        band={{ from: 0, to: 20 }}
        series={[{ label: "a", points }]}
      />
    );
    const rect = container.querySelector("rect.opacity-10");
    const firstDot = container.querySelector("circle");
    expect(rect?.getAttribute("x")).toBe(firstDot?.getAttribute("cx"));
    rerender(
      <LineChart
        title="t"
        band={{ from: 40, to: 50 }}
        series={[{ label: "a", points }]}
      />
    );
    expect(container.querySelector("rect.opacity-10")).toBeNull();
    rerender(
      <LineChart
        title="t"
        band={{ from: 0, to: 50 }}
        series={[{ label: "a", points: [{ x: 10, y: 1 }] }]}
      />
    );
    expect(container.querySelector("rect.opacity-10")).toBeNull();
  });

  it("draws the highlighted line thicker, and no fill without area", () => {
    const { container } = render(<LineChart title="t" series={memoryLines} />);
    const widths = [...container.querySelectorAll("polyline")].map((p) =>
      p.getAttribute("stroke-width")
    );
    expect(widths).toEqual(["1.5", "2.5"]);
    expect(container.querySelector("path")).toBeNull();
  });

  describe("date labels", () => {
    const zone = process.env.TZ;
    afterEach(() => {
      process.env.TZ = zone;
    });
    const chart = (days: Date[]) => (
      <LineChart
        title="t"
        series={[{ label: "a", points: days.map((x, i) => ({ x, y: i })) }]}
      />
    );

    it("writes local-midnight days in local time, across a DST change", () => {
      process.env.TZ = "Europe/Oslo";
      const { container } = render(
        chart([27, 28, 29].map((d) => new Date(2027, 2, d)))
      );
      expect(xTickText(container)).toEqual(["Mar 27", "Mar 28", "Mar 29"]);
    });

    it("writes UTC-midnight days in UTC, west of UTC too", () => {
      process.env.TZ = "America/New_York";
      const { container } = render(
        chart([1, 2, 3].map((d) => new Date(Date.UTC(2027, 0, d))))
      );
      expect(xTickText(container)).toEqual(["Jan 1", "Jan 2", "Jan 3"]);
    });
  });

  it("skips a band whose kind doesn't match the x axis", () => {
    const { container } = render(
      <LineChart
        title="t"
        band={{ from: new Date(0), to: new Date(5) }}
        series={[{ label: "a", points: [0, 5, 10].map((x) => ({ x, y: x })) }]}
      />
    );
    expect(container.querySelector("rect.opacity-10")).toBeNull();
  });

  it("writes a negative in the point's title and the end label", () => {
    const { container } = render(
      <LineChart
        title="t"
        series={[
          {
            label: "a",
            points: [
              { x: 0, y: 5 },
              { x: 1, y: -4 }
            ]
          }
        ]}
      />
    );
    const titles = [...container.querySelectorAll("circle > title")].map(
      (t) => t.textContent
    );
    expect(titles[1]).toBe("a, 1: \u22124");
    expect(endLabels(container)[0]).toHaveTextContent("a\u22124");
  });

  it("starts a leader just past the end of its line", () => {
    const { container } = render(
      <LineChart
        title="t"
        series={[
          { label: "long", points: [0, 1, 2].map((x) => ({ x, y: 5 })) },
          { label: "short", points: [0, 1].map((x) => ({ x, y: 9 })) }
        ]}
      />
    );
    const leader = container.querySelector("line[stroke-dasharray]");
    const shortEnd = [...container.querySelectorAll("circle")].at(-1);
    expect(Number(leader?.getAttribute("x1"))).toBeCloseTo(
      Number(shortEnd?.getAttribute("cx")) + 6
    );
  });

  it("closes each run's area at that run's own ends, and draws no line for a lone point", () => {
    const { container } = render(
      <LineChart
        title="t"
        area
        series={[
          {
            label: "a",
            points: [0, 1, 2, 3, 4, 5].map((x) => ({
              x,
              y: x === 2 || x === 4 ? Number.NaN : 10
            }))
          }
        ]}
      />
    );
    expect(container.querySelectorAll("polyline")).toHaveLength(1);
    const paths = [...container.querySelectorAll("path")];
    expect(paths).toHaveLength(1);
    const dots = [...container.querySelectorAll("circle")].map((c) =>
      Number(c.getAttribute("cx")).toFixed(2)
    );
    const d = paths[0].getAttribute("d") ?? "";
    expect(d).toContain(`L${dots[1]},232L${dots[0]},232Z`);
  });

  it("never crowds the last tick, whatever the count", () => {
    atWidth(320);
    for (let n = 5; n <= 60; n++) {
      const points = Array.from({ length: n }, (_, i) => ({ x: i, y: i }));
      const { container, unmount } = render(
        <LineChart title="t" series={[{ label: "a", points }]} />
      );
      const xs = [...container.querySelectorAll('text[y="250"]')].map((t) =>
        Number(t.getAttribute("x"))
      );
      const widest = textWidth(String(n - 1), 12) + 12;
      for (let i = 1; i < xs.length; i++)
        expect(xs[i] - xs[i - 1]).toBeGreaterThanOrEqual(widest - 0.01);
      unmount();
    }
  });
});

describe("StackedBarChart", () => {
  const rows = [
    { label: "Week 1", values: [30, 10, 0] },
    { label: "Week 2", values: [20, 20, 20] }
  ];
  const series = ["Text", "Images", "Voice"];
  const totals = (container: HTMLElement) =>
    [...container.querySelectorAll("text.fill-gryt-text")].map(
      (t) => t.textContent
    );
  const parts = (container: HTMLElement) =>
    [...container.querySelectorAll("rect")].filter((r) =>
      r.querySelector("title")
    );

  it("names every part and the total of every row", () => {
    render(
      <StackedBarChart title="Messages" unit="k" series={series} rows={rows} />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Messages: Week 1: Text 30 k, Images 10 k, Voice 0 k, total 40 k; Week 2: Text 20 k, Images 20 k, Voice 20 k, total 60 k"
    );
  });

  it("stacks the parts bottom first in chart colours, with a title on each", () => {
    const { container } = render(
      <StackedBarChart title="t" series={series} rows={rows} />
    );
    const week2 = parts(container).slice(2);
    expect(week2.map((r) => r.getAttribute("fill"))).toEqual([
      chartColor(0),
      chartColor(1),
      chartColor(2)
    ]);
    const ys = week2.map((r) => Number(r.getAttribute("y")));
    expect(ys[0]).toBeGreaterThan(ys[1]);
    expect(ys[1]).toBeGreaterThan(ys[2]);
    expect(week2[0].querySelector("title")).toHaveTextContent(
      "Week 2, Text 20"
    );
  });

  it("is columns by default, with a legend naming every series", () => {
    const { container } = render(
      <StackedBarChart title="t" series={series} rows={rows} />
    );
    const week1 = parts(container)[0];
    expect(Number(week1.getAttribute("width"))).toBeLessThanOrEqual(48);
    for (const name of series)
      expect(screen.getByText(name)).toBeInTheDocument();
    const swatches = [...container.querySelectorAll("rect")].filter(
      (r) => r.getAttribute("width") === "12"
    );
    expect(swatches.map((r) => r.getAttribute("fill"))).toEqual(
      series.map((_, i) => chartColor(i))
    );
  });

  it("writes each column's total on top", () => {
    const { container } = render(
      <StackedBarChart title="t" series={series} rows={rows} />
    );
    expect(totals(container)).toEqual(["40", "60"]);
  });

  it("draws shares in percent mode and keeps the real values in text", () => {
    const { container } = render(
      <StackedBarChart
        title="t"
        unit="kbps"
        percent
        series={series}
        rows={rows}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: Week 1: Text 30 kbps (75%), Images 10 kbps (25%), Voice 0 kbps (0%); Week 2: Text 20 kbps (34%), Images 20 kbps (33%), Voice 20 kbps (33%)"
    );
    const heights = (from: number, to: number) =>
      parts(container)
        .slice(from, to)
        .reduce((sum, r) => sum + Number(r.getAttribute("height")), 0);
    expect(Math.abs(heights(0, 2) - heights(2, 5))).toBeLessThan(4);
    expect(totals(container)).toEqual([]);
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("lays rows out sideways with labels on the left and totals at the end", () => {
    const { container } = render(
      <StackedBarChart
        title="t"
        orientation="horizontal"
        series={series}
        rows={rows}
      />
    );
    const [text, images] = parts(container);
    expect(Number(text.getAttribute("height"))).toBe(24);
    expect(Number(images.getAttribute("x"))).toBeGreaterThan(
      Number(text.getAttribute("x"))
    );
    expect(screen.getByText("Week 1")).toHaveAttribute("text-anchor", "end");
    expect(totals(container)).toEqual(["40", "60"]);
  });

  it("leaves out values that aren't finite, rows with none, and counts negatives as 0", () => {
    render(
      <StackedBarChart
        title="t"
        series={["a", "b"]}
        rows={[
          { label: "r1", values: [Number.NaN, -5] },
          { label: "r2", values: [Number.NaN] },
          { label: "r3", values: [2] }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: r1: b \u22125, total 0; r3: a 2, total 2"
    );
  });

  it("gives series past the fifth the shared grey", () => {
    const { container } = render(
      <StackedBarChart
        title="t"
        series={["1", "2", "3", "4", "5", "6"]}
        rows={[{ label: "r", values: [1, 1, 1, 1, 1, 1] }]}
      />
    );
    expect(parts(container)[5].getAttribute("fill")).toBe(OTHER_COLOR);
  });

  it("drops totals that don't fit a narrow column, and renders on the server", () => {
    atWidth(320);
    const { container } = render(
      <StackedBarChart
        title="t"
        unit="kbps"
        series={series}
        rows={Array.from({ length: 10 }, (_, i) => ({
          label: `r${String(i)}`,
          values: [123456, 1, 1]
        }))}
      />
    );
    expect(totals(container)).toEqual([]);
    expect(
      renderToString(<StackedBarChart title="t" series={series} rows={rows} />)
    ).toContain("<rect");
  });

  it("draws nothing for an empty part, and seams only between drawn parts", () => {
    const { container } = render(
      <StackedBarChart
        title="t"
        series={series}
        rows={[{ label: "r", values: [0, 10, 10] }]}
      />
    );
    const [low, high] = parts(container);
    expect(parts(container)).toHaveLength(2);
    expect(low.getAttribute("fill")).toBe(chartColor(1));
    const bottom = (r: Element) =>
      Number(r.getAttribute("y")) + Number(r.getAttribute("height"));
    expect(bottom(low)).toBeCloseTo(220);
    expect(Number(low.getAttribute("y")) - bottom(high)).toBeCloseTo(1.5);
  });

  it("draws nothing for an empty part sideways", () => {
    const { container } = render(
      <StackedBarChart
        title="t"
        orientation="horizontal"
        series={series}
        rows={[{ label: "r", values: [0, 10, 10] }]}
      />
    );
    expect(parts(container)).toHaveLength(2);
    expect(parts(container)[0].getAttribute("fill")).toBe(chartColor(1));
  });

  it("moves the plot down by the height of a wrapped legend, both ways", () => {
    atWidth(320);
    const long = ["Text messages", "Images", "Voice notes", "Reactions"];
    for (const orientation of ["vertical", "horizontal"] as const) {
      const { container, unmount } = render(
        <StackedBarChart
          title="t"
          orientation={orientation}
          series={long}
          rows={rows}
        />
      );
      const { legendRows, shift } = legendShift(container);
      expect(legendRows).toBeGreaterThan(1);
      expect(shift).toBe(24 + 22 * (legendRows - 1));
      unmount();
    }
  });

  it("scales every row by the same factor past 1e300, with real numbers on the axis", () => {
    const { container } = render(
      <StackedBarChart
        title="t"
        orientation="horizontal"
        format={(v) => v.toExponential(1)}
        series={["a", "b"]}
        rows={[
          { label: "big", values: [1e300, 1e300] },
          { label: "half", values: [1e300, 0] }
        ]}
      />
    );
    const [a, b, c] = parts(container);
    const length = (r: Element) => Number(r.getAttribute("width"));
    expect(length(c)).toBeCloseTo(length(a), 5);
    expect(length(a) + length(b)).toBeGreaterThan(length(c) * 1.9);
    const biggestTick = Math.max(...tickTexts(container).map((t) => Number(t)));
    expect(biggestTick).toBeGreaterThanOrEqual(2e300);
  });

  it("leaves a seam between parts sideways too", () => {
    const { container } = render(
      <StackedBarChart
        title="t"
        orientation="horizontal"
        series={series}
        rows={[{ label: "r", values: [10, 10] }]}
      />
    );
    const [a, b] = parts(container);
    expect(Number(b.getAttribute("x"))).toBeCloseTo(
      Number(a.getAttribute("x")) + Number(a.getAttribute("width")) + 1.5
    );
  });

  it("keeps each part's colour by series when an earlier one is left out", () => {
    const { container } = render(
      <StackedBarChart
        title="t"
        series={series}
        rows={[{ label: "r", values: [Number.NaN, 5, 5] }]}
      />
    );
    expect(parts(container).map((r) => r.getAttribute("fill"))).toEqual([
      chartColor(1),
      chartColor(2)
    ]);
  });

  it("writes no totals sideways in percent mode", () => {
    const { container } = render(
      <StackedBarChart
        title="t"
        percent
        orientation="horizontal"
        series={series}
        rows={rows}
      />
    );
    expect(totals(container)).toEqual([]);
  });

  it("makes shares add to 100 and writes a tiny one as <1%", () => {
    render(
      <StackedBarChart
        title="t"
        percent
        series={series}
        rows={[
          { label: "a", values: [1, 1, 1] },
          { label: "b", values: [1000, 1, 0] }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: a: Text 1 (34%), Images 1 (33%), Voice 1 (33%); b: Text 1,000 (100%), Images 1 (<1%), Voice 0 (0%)"
    );
  });

  it("survives totals past what a number can hold", () => {
    const { container } = render(
      <StackedBarChart
        title="t"
        series={["a", "b"]}
        rows={[{ label: "r", values: [1e300, 1e300] }]}
      />
    );
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
    for (const rect of parts(container))
      expect(Number(rect.getAttribute("y"))).toBeGreaterThanOrEqual(0);
  });

  it("wraps a legend that doesn't fit in one row, and leaves a short one alone", () => {
    atWidth(320);
    const { container } = render(
      <StackedBarChart
        title="t"
        series={["Text messages", "Images", "Voice notes", "Reactions"]}
        rows={rows}
      />
    );
    const swatches = [...container.querySelectorAll("rect")].filter(
      (r) => r.getAttribute("width") === "12"
    );
    const rowsUsed = new Set(swatches.map((r) => r.getAttribute("y")));
    expect(rowsUsed.size).toBeGreaterThan(1);
    expect(screen.getByText("Text messages")).toBeInTheDocument();
    expect(screen.queryByText(/…/)).toBeNull();
  });
});

describe("spreadLabels", () => {
  it("keeps labels a gap apart and pushes them back inside the bottom", () => {
    expect(spreadLabels([100, 100, 100], 0, 110, 20)).toEqual([70, 90, 110]);
  });

  it("closes the gap when there are too many to fit", () => {
    const out = spreadLabels([5, 5, 5, 5, 5], 0, 40, 20);
    expect(out).toEqual([0, 10, 20, 30, 40]);
  });
});

describe("SlopeChart", () => {
  const rows = [
    { label: "Idle", before: 448, after: 56, highlight: true },
    { label: "In a call", before: 610, after: 95 }
  ];
  const lines = (container: HTMLElement) =>
    [...container.querySelectorAll("line")].filter((l) =>
      l.getAttribute("stroke")
    );
  const endLabels = (container: HTMLElement, anchor: "start" | "end") =>
    [...container.querySelectorAll("text")].filter(
      (t) =>
        t.querySelector("tspan") && t.getAttribute("text-anchor") === anchor
    );
  const leaders = (container: HTMLElement) =>
    container.querySelectorAll("line.stroke-gryt-muted");

  it("names both sides of every row", () => {
    render(
      <SlopeChart
        title="Memory"
        unit="MB"
        labels={["Old", "New"]}
        rows={rows}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Memory: Idle: Old 448 MB, New 56 MB; In a call: Old 610 MB, New 95 MB"
    );
    expect(screen.getByText("Old")).toHaveAttribute("text-anchor", "end");
    expect(screen.getByText("New")).toHaveAttribute("text-anchor", "start");
  });

  it("draws each row from left to right, the highlight in the accent and thicker", () => {
    const { container } = render(<SlopeChart title="t" rows={rows} />);
    const [idle, call] = lines(container);
    expect(idle.getAttribute("stroke")).toBe("var(--gryt-chart-accent)");
    expect(call.getAttribute("stroke")).toBe("var(--gryt-chart-muted)");
    expect(idle.getAttribute("stroke-width")).toBe("2.5");
    expect(call.getAttribute("stroke-width")).toBe("1.5");
    expect(Number(idle.getAttribute("y2"))).toBeGreaterThan(
      Number(idle.getAttribute("y1"))
    );
    expect(container.querySelectorAll("circle > title")).toHaveLength(4);
    expect(container.querySelector("circle > title")).toHaveTextContent(
      "Idle, Before: 448"
    );
  });

  it("puts every line in the accent when none is highlighted", () => {
    const { container } = render(
      <SlopeChart
        title="t"
        rows={rows.map(({ label, before, after }) => ({
          label,
          before,
          after
        }))}
      />
    );
    expect(lines(container).map((l) => l.getAttribute("stroke"))).toEqual([
      "var(--gryt-chart-accent)",
      "var(--gryt-chart-accent)"
    ]);
  });

  it("keeps labels apart when rows end at the same value", () => {
    const { container } = render(
      <SlopeChart
        title="t"
        rows={["a", "b", "c"].map((label) => ({
          label,
          before: 10,
          after: 50
        }))}
      />
    );
    for (const anchor of ["start", "end"] as const) {
      const ys = endLabels(container, anchor)
        .map((t) => Number(t.getAttribute("y")))
        .sort((a, b) => a - b);
      expect(ys).toHaveLength(3);
      expect(ys[1] - ys[0]).toBeGreaterThanOrEqual(20);
      expect(ys[2] - ys[1]).toBeGreaterThanOrEqual(20);
    }
    expect(leaders(container).length).toBeGreaterThanOrEqual(4);
  });

  it("draws no leader for a label that stays by its dot", () => {
    const { container } = render(
      <SlopeChart
        title="t"
        rows={[
          { label: "a", before: 10, after: 90 },
          { label: "b", before: 90, after: 10 }
        ]}
      />
    );
    expect(leaders(container)).toHaveLength(0);
  });

  it("grows taller instead of letting many rows overlap", () => {
    const many = Array.from({ length: 30 }, (_, i) => ({
      label: `r${String(i)}`,
      before: 10,
      after: 10
    }));
    const { container } = render(<SlopeChart title="t" rows={many} />);
    const ys = endLabels(container, "start")
      .map((t) => Number(t.getAttribute("y")))
      .sort((a, b) => a - b);
    for (let i = 1; i < ys.length; i++)
      expect(ys[i] - ys[i - 1]).toBeGreaterThanOrEqual(20);
    const height = Number(
      container.querySelector("svg")?.getAttribute("viewBox")?.split(" ")[3]
    );
    expect(height).toBeGreaterThan(ys[ys.length - 1]);
  });

  it("writes each end label just outside its dot, with the name isolated from the value", () => {
    const { container } = render(<SlopeChart title="t" rows={rows} />);
    const [left, right] = [...container.querySelectorAll("circle")].map((c) =>
      Number(c.getAttribute("cx"))
    );
    const xs = (anchor: "start" | "end") =>
      endLabels(container, anchor).map((t) => Number(t.getAttribute("x")));
    expect(xs("end")).toEqual([left - 16, left - 16]);
    expect(xs("start")).toEqual([right + 16, right + 16]);
    const name = screen.getAllByText("Idle")[0];
    expect(name).toHaveAttribute("unicode-bidi", "isolate");
  });

  it("cuts a name to fit beside its value, and drops it when a long value fills the side", () => {
    atWidth(320);
    const { container, unmount } = render(
      <SlopeChart
        title="t"
        rows={[{ label: "A rather long channel name", before: 4, after: 2 }]}
      />
    );
    const names = [...container.querySelectorAll("tspan")].map(
      (t) => t.textContent
    );
    expect(names.some((n) => n?.endsWith("…"))).toBe(true);
    unmount();
    for (const [before, after] of [
      [123456.7, 98765.4],
      [12345678.9, 9876543.2]
    ]) {
      const { container: wide, unmount: done } = render(
        <SlopeChart
          title="t"
          unit="kbps"
          rows={[{ label: "Voice", before, after }]}
        />
      );
      for (const text of wide.querySelectorAll("text")) {
        if (!text.querySelector("tspan")) continue;
        const x = Number(text.getAttribute("x"));
        const words = text.textContent ?? "";
        const size = text.getAttribute("class")?.includes("11px") ? 11 : 13;
        const span = textWidth(words, size);
        const [from, to] =
          text.getAttribute("text-anchor") === "end"
            ? [x - span, x]
            : [x, x + span];
        expect(from).toBeGreaterThanOrEqual(0);
        expect(to).toBeLessThanOrEqual(320);
      }
      done();
    }
  });

  it("writes the real value, leaves out rows that aren't finite, and renders on the server", () => {
    render(
      <SlopeChart
        title="t"
        rows={[
          { label: "a", before: -3, after: 2 },
          { label: "b", before: Number.NaN, after: 2 }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: a: Before \u22123, After 2"
    );
    expect(renderToString(<SlopeChart title="t" rows={rows} />)).toContain(
      "<circle"
    );
  });
});

describe("DumbbellChart", () => {
  const rows = [
    { label: "Same city", before: 38, after: 14 },
    { label: "Abroad", before: 70, after: 90 }
  ];
  const dots = (container: HTMLElement) => [
    ...container.querySelectorAll("circle")
  ];

  it("names both values of every row and draws old in grey, new in the accent", () => {
    const { container } = render(
      <DumbbellChart
        title="Latency"
        unit="ms"
        labels={["Old", "New"]}
        rows={rows}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Latency: Same city: Old 38 ms, New 14 ms; Abroad: Old 70 ms, New 90 ms"
    );
    const [old, now] = dots(container);
    expect(old).toHaveClass("fill-(--gryt-chart-muted)");
    expect(now).toHaveClass("fill-(--gryt-chart-accent)");
    expect(old.querySelector("title")).toHaveTextContent(
      "Same city, Old: 38 ms"
    );
    expect(screen.getByText("Old")).toBeInTheDocument();
  });

  it("is columns by default, each new value written past its dot", () => {
    const { container } = render(<DumbbellChart title="t" rows={rows} />);
    const [oldCity, newCity, oldAbroad, newAbroad] = dots(container);
    expect(oldCity.getAttribute("cx")).toBe(newCity.getAttribute("cx"));
    expect(Number(newCity.getAttribute("cy"))).toBeGreaterThan(
      Number(oldCity.getAttribute("cy"))
    );
    const value = (text: string) => screen.getByText(text);
    expect(Number(value("After 14").getAttribute("y"))).toBeGreaterThan(
      Number(newCity.getAttribute("cy"))
    );
    expect(Number(value("After 90").getAttribute("y"))).toBeLessThan(
      Number(newAbroad.getAttribute("cy"))
    );
    expect(Number(value("Before 70").getAttribute("y"))).toBeGreaterThan(
      Number(oldAbroad.getAttribute("cy"))
    );
  });

  it("moves a value beside its dot when there's no room under it", () => {
    render(
      <DumbbellChart
        title="t"
        rows={[{ label: "a", before: 0.2, after: 100 }]}
      />
    );
    expect(screen.getByText("Before 0.2")).toHaveAttribute(
      "text-anchor",
      "start"
    );
    expect(screen.getByText("Before 0.2")).toHaveAttribute(
      "dominant-baseline",
      "middle"
    );
  });

  it("leaves a value near the axis to its title when the column is narrow too", () => {
    atWidth(640);
    render(
      <DumbbellChart
        title="t"
        labels={["Old", "New"]}
        rows={Array.from({ length: 8 }, (_, i) => ({
          label: `r${String(i)}`,
          before: 0.2,
          after: 100
        }))}
      />
    );
    expect(screen.queryByText("Old 0.2")).toBeNull();
    expect(
      screen.getAllByText("New 100", { selector: "text.font-semibold" })
    ).toHaveLength(8);
  });

  it("lays rows out sideways with values outside the two dots", () => {
    const { container } = render(
      <DumbbellChart
        title="t"
        orientation="horizontal"
        rows={[{ label: "Same city", before: 90, after: 60 }]}
      />
    );
    const [oldCity, newCity] = dots(container);
    expect(oldCity.getAttribute("cy")).toBe(newCity.getAttribute("cy"));
    expect(Number(oldCity.getAttribute("cx"))).toBeGreaterThan(
      Number(newCity.getAttribute("cx"))
    );
    expect(screen.getByText("Before 90")).toHaveAttribute(
      "text-anchor",
      "start"
    );
    expect(screen.getByText("After 60")).toHaveAttribute("text-anchor", "end");
    expect(screen.getByText("Same city")).toHaveAttribute("text-anchor", "end");
  });

  it("lifts a value over its dot when there's no room beside it", () => {
    render(
      <DumbbellChart
        title="t"
        orientation="horizontal"
        rows={[{ label: "Patch", before: 92, after: 3 }]}
      />
    );
    const three = screen.getByText("After 3");
    expect(three).toHaveAttribute("text-anchor", "start");
    expect(three).not.toHaveAttribute("dominant-baseline");
  });

  it("writes each dot's name in front of its value, so colour isn't the only cue", () => {
    render(<DumbbellChart title="t" labels={["Old", "New"]} rows={rows} />);
    for (const words of ["Old 38", "New 14", "Old 70", "New 90"])
      expect(screen.getByText(words)).toBeInTheDocument();
  });

  it("drops the unit from column values before dropping the values", () => {
    atWidth(640);
    render(
      <DumbbellChart
        title="t"
        unit="ms"
        rows={Array.from({ length: 7 }, (_, i) => ({
          label: `r${String(i)}`,
          before: 38,
          after: 14
        }))}
      />
    );
    expect(screen.getAllByText("Before 38")).toHaveLength(7);
    expect(screen.queryByText("Before 38 ms")).toBeNull();
  });

  it("writes the real value, leaves out rows that aren't finite, and renders on the server", () => {
    render(
      <DumbbellChart
        title="t"
        rows={[
          { label: "a", before: -3, after: 2 },
          { label: "b", before: 1, after: Number.POSITIVE_INFINITY }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: a: Before \u22123, After 2"
    );
    expect(renderToString(<DumbbellChart title="t" rows={rows} />)).toContain(
      "<circle"
    );
  });
});

describe("DotPlot", () => {
  const rows = [
    { label: "Old", samples: [30, 40, 50] },
    { label: "New", samples: [12, 14, 16, 18], highlight: true }
  ];
  const medians = (container: HTMLElement) =>
    [...container.querySelectorAll("line")].filter((l) =>
      l.querySelector("title")
    );

  it("names the median and every sample of every row", () => {
    render(<DotPlot title="Latency" unit="ms" rows={rows} />);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Latency: Old: median 40 ms; 30 ms, 40 ms, 50 ms. New: median 15 ms; 12 ms, 14 ms, 16 ms, 18 ms"
    );
  });

  it("draws a dot with a title for every sample, the highlight in the accent", () => {
    const { container } = render(<DotPlot title="t" rows={rows} />);
    const dots = [...container.querySelectorAll("circle")];
    expect(dots).toHaveLength(7);
    expect(dots[0]).toHaveClass("fill-(--gryt-chart-muted)");
    expect(dots[3]).toHaveClass("fill-(--gryt-chart-accent)");
    expect(dots[0].querySelector("title")).toHaveTextContent("Old: 30");
  });

  it("is columns by default, with the median line across each strip", () => {
    const { container } = render(<DotPlot title="t" rows={rows} />);
    const dots = [...container.querySelectorAll("circle")];
    const ys = dots.slice(0, 3).map((d) => Number(d.getAttribute("cy")));
    expect(ys[0]).toBeGreaterThan(ys[2]);
    const [old] = medians(container);
    expect(old.getAttribute("y1")).toBe(old.getAttribute("y2"));
    expect(Number(old.getAttribute("y1"))).toBeCloseTo(ys[1]);
    expect(old.querySelector("title")).toHaveTextContent("Old, median: 40");
    const xs = dots.slice(0, 3).map((d) => Number(d.getAttribute("cx")));
    expect(Math.min(...xs)).toBeGreaterThanOrEqual(
      Number(old.getAttribute("x1"))
    );
    expect(Math.max(...xs)).toBeLessThanOrEqual(Number(old.getAttribute("x2")));
  });

  it("writes each median above its strip", () => {
    const { container } = render(<DotPlot title="t" rows={rows} />);
    const written = [...container.querySelectorAll("text.fill-gryt-text")];
    expect(written.map((t) => t.textContent)).toEqual(["40", "15"]);
    const top = Math.min(
      ...[...container.querySelectorAll("circle")]
        .slice(0, 3)
        .map((d) => Number(d.getAttribute("cy")))
    );
    expect(Number(written[0].getAttribute("y"))).toBeLessThan(top);
  });

  it("lays rows out sideways and sorts them by median", () => {
    const { container } = render(
      <DotPlot
        title="t"
        orientation="horizontal"
        sort="ascending"
        rows={rows}
      />
    );
    expect(screen.getByRole("img").getAttribute("aria-label")).toMatch(
      /^t: New: .*\. Old: /
    );
    const [first] = medians(container);
    expect(first.getAttribute("x1")).toBe(first.getAttribute("x2"));
    expect(screen.getByText("New")).toHaveAttribute("text-anchor", "end");
    const dotYs = [...container.querySelectorAll("circle")]
      .slice(0, 4)
      .map((d) => Number(d.getAttribute("cy")));
    expect(Math.max(...dotYs)).toBeLessThanOrEqual(
      Number(first.getAttribute("y2"))
    );
  });

  it("puts every row in the accent when none is highlighted", () => {
    const { container } = render(
      <DotPlot
        title="t"
        rows={rows.map(({ label, samples }) => ({ label, samples }))}
      />
    );
    const classes = [...container.querySelectorAll("circle")].map((d) =>
      d.getAttribute("class")
    );
    expect(new Set(classes)).toEqual(
      new Set(["fill-(--gryt-chart-accent) stroke-(--gryt-chart-accent)"])
    );
  });

  it("sorts rows by median, highest first when descending", () => {
    render(<DotPlot title="t" sort="descending" rows={[...rows].reverse()} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toMatch(
      /^t: Old: .*\. New: /
    );
  });

  it("spreads a strip's dots across it, a little see-through so dense spots read darker", () => {
    const { container } = render(
      <DotPlot title="t" rows={[{ label: "a", samples: [5, 5, 5, 5, 5, 5] }]} />
    );
    const dots = [...container.querySelectorAll("circle")];
    expect(new Set(dots.map((d) => d.getAttribute("cx"))).size).toBe(6);
    expect(new Set(dots.map((d) => d.getAttribute("cy"))).size).toBe(1);
    for (const dot of dots) expect(dot).toHaveAttribute("fill-opacity", "0.6");
  });

  it("rings each see-through dot in its own colour at full opacity", () => {
    const { container } = render(<DotPlot title="t" rows={rows} />);
    const dots = [...container.querySelectorAll("circle")];
    expect(dots[0]).toHaveClass("stroke-(--gryt-chart-muted)");
    expect(dots[3]).toHaveClass("stroke-(--gryt-chart-accent)");
    for (const dot of dots) {
      expect(dot).toHaveAttribute("stroke-width", "1");
      expect(dot).not.toHaveAttribute("stroke-opacity");
    }
  });

  it("leaves medians to the titles when a column is too narrow to write them", () => {
    atWidth(320);
    const { container } = render(
      <DotPlot
        title="t"
        unit="ms"
        rows={Array.from({ length: 8 }, (_, i) => ({
          label: `r${String(i)}`,
          samples: [1000 + i, 2000 + i]
        }))}
      />
    );
    expect(container.querySelectorAll("text.fill-gryt-text")).toHaveLength(0);
    expect(container.querySelector("line > title")).toHaveTextContent(
      "r0, median: 1,500 ms"
    );
  });

  it("writes the median past the last dot when sideways", () => {
    const { container } = render(
      <DotPlot title="t" orientation="horizontal" rows={rows} />
    );
    const furthest = Math.max(
      ...[...container.querySelectorAll("circle")]
        .slice(0, 3)
        .map((d) => Number(d.getAttribute("cx")))
    );
    const median = screen.getByText("40", { selector: "text.fill-gryt-text" });
    expect(Number(median.getAttribute("x"))).toBeGreaterThan(furthest);
  });

  it("keeps the same spread on every render", () => {
    const a = renderToString(<DotPlot title="t" rows={rows} />);
    const b = renderToString(<DotPlot title="t" rows={rows} />);
    expect(a).toBe(b);
  });

  it("leaves out samples that aren't finite, rows with none, and writes negatives", () => {
    render(
      <DotPlot
        title="t"
        rows={[
          { label: "a", samples: [Number.NaN, -2, 4] },
          { label: "b", samples: [Number.POSITIVE_INFINITY] }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: a: median 1; \u22122, 4"
    );
  });

  it("sums up a row with too many samples to list", () => {
    const samples = Array.from({ length: 60 }, (_, i) => i);
    render(<DotPlot title="t" rows={[{ label: "a", samples }]} />);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: a: median 29.5; 60 samples from 0 to 59"
    );
  });

  it("survives values at the ends of what a number can hold", () => {
    const { container } = render(
      <DotPlot
        title="t"
        rows={[{ label: "a", samples: [1e308, -1e308, 5e-324] }]}
      />
    );
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
  });
});

describe("Histogram", () => {
  const bars = (container: HTMLElement) =>
    [...container.querySelectorAll("rect")].filter((r) =>
      r.querySelector("title")
    );

  it("counts values into nice ranges and names every bar", () => {
    render(
      <Histogram
        title="Latency"
        unit="ms"
        bins={5}
        values={[1, 2, 2, 3, 7, 9]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Latency: 0 to 2 ms: 1, 2 to 4 ms: 3, 4 to 6 ms: 0, 6 to 8 ms: 1, 8 to 10 ms: 1"
    );
  });

  it("draws touching columns as tall as their counts, each with a title", () => {
    const { container } = render(
      <Histogram title="t" bins={5} values={[1, 2, 2, 3, 7, 9]} />
    );
    const drawn = bars(container);
    expect(drawn).toHaveLength(5);
    const heights = drawn.map((r) => Number(r.getAttribute("height")));
    expect(heights[1]).toBeCloseTo(heights[0] * 3);
    expect(heights[2]).toBe(0);
    const end =
      Number(drawn[0].getAttribute("x")) +
      Number(drawn[0].getAttribute("width"));
    expect(Number(drawn[1].getAttribute("x")) - end).toBeCloseTo(1);
    expect(drawn[1].querySelector("title")).toHaveTextContent("2 to 4: 3");
  });

  it("puts bars overlapping the highlight in the accent and the rest in grey", () => {
    const { container } = render(
      <Histogram
        title="t"
        bins={5}
        highlight={[5, 2]}
        values={[1, 2, 2, 3, 7, 9]}
      />
    );
    expect(bars(container).map((r) => r.getAttribute("class"))).toEqual([
      "fill-(--gryt-chart-muted)",
      "fill-(--gryt-chart-accent)",
      "fill-(--gryt-chart-accent)",
      "fill-(--gryt-chart-muted)",
      "fill-(--gryt-chart-muted)"
    ]);
  });

  it("draws marks as dashed lines named at the top, and points at ones outside from the edge", () => {
    const { container } = render(
      <Histogram
        title="t"
        bins={5}
        values={[1, 2, 2, 3, 7, 9]}
        marks={[
          { value: 2.5, label: "median" },
          { value: 50, label: "far" }
        ]}
      />
    );
    const lines = container.querySelectorAll("line[stroke-dasharray]");
    expect(lines).toHaveLength(1);
    expect(screen.getByText("median 2.5")).toBeInTheDocument();
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain(
      "median 2.5; far 50"
    );
    const far = screen.getByText("far 50 \u2192");
    expect(far).toHaveAttribute("text-anchor", "end");
    const bars = [...container.querySelectorAll("rect")].filter((r) =>
      r.querySelector("title")
    );
    const last = bars[bars.length - 1];
    const end =
      Number(last.getAttribute("x")) + Number(last.getAttribute("width"));
    expect(
      Math.abs(Number(far.getAttribute("x")) - (end - 4))
    ).toBeLessThanOrEqual(1);
  });

  it("points at a mark below the data from the left edge", () => {
    render(
      <Histogram
        title="t"
        bins={5}
        values={[10, 12, 14]}
        marks={[{ value: 1, label: "low" }]}
      />
    );
    expect(screen.getByText("\u2190 low 1")).toHaveAttribute(
      "text-anchor",
      "start"
    );
  });

  it("puts each value in its own range when the step is a decimal", () => {
    render(
      <Histogram
        title="t"
        bins={10}
        values={[0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]}
      />
    );
    const name = screen.getByRole("img").getAttribute("aria-label") ?? "";
    expect(name).toContain("0.2 to 0.3: 1, 0.3 to 0.4: 1");
    expect(name.split(", ").every((part) => part.endsWith(": 1"))).toBe(true);
  });

  it("bins values just past a nice edge without running off the end", () => {
    render(<Histogram title="t" bins={10} values={[1.7, 1.8, 2, 2.6]} />);
    const counts = (screen.getByRole("img").getAttribute("aria-label") ?? "")
      .split(", ")
      .map((part) => Number(part.split(": ").pop()));
    expect(counts.reduce((a, b) => a + b, 0)).toBe(4);
  });

  it("gives the top value its own bar when it sits on an edge", () => {
    render(<Histogram title="t" bins={10} values={[0, 0.1, 0.2, 0.3]} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toMatch(
      /0\.3 to 0\.35: 1$/
    );
  });

  it("leaves a fourth close mark's name to its title, and keeps lines below every label", () => {
    const { container } = render(
      <Histogram
        title="t"
        values={Array.from({ length: 100 }, (_, i) => i)}
        marks={[50, 51, 52, 53].map((value, i) => ({
          value,
          label: "abcd"[i]
        }))}
      />
    );
    const labels = [...container.querySelectorAll("text.fill-gryt-text")];
    expect(labels.map((t) => t.textContent)).toHaveLength(3);
    expect(screen.queryByText("d 53")).toBeNull();
    expect(container.querySelectorAll("g > title")).toHaveLength(4);
    const lowest = Math.max(...labels.map((t) => Number(t.getAttribute("y"))));
    for (const line of container.querySelectorAll("line[stroke-dasharray]"))
      expect(Number(line.getAttribute("y1"))).toBeGreaterThan(lowest + 3);
  });

  it("staggers marks that sit close together onto separate rows", () => {
    const { container } = render(
      <Histogram
        title="t"
        values={Array.from({ length: 100 }, (_, i) => i)}
        marks={[
          { value: 90, label: "d" },
          { value: 52, label: "c" },
          { value: 50, label: "a" },
          { value: 51, label: "b" }
        ]}
      />
    );
    const spot = (words: string) => {
      const t = screen.getByText(words);
      return { x: Number(t.getAttribute("x")), y: Number(t.getAttribute("y")) };
    };
    const ys = ["a 50", "b 51", "c 52"].map((w) => spot(w).y);
    expect(new Set(ys).size).toBe(3);
    expect(spot("d 90").y).toBe(Math.min(...ys));
    const lines = [...container.querySelectorAll("line[stroke-dasharray]")];
    expect(lines).toHaveLength(4);
    const tallest = Math.max(
      ...[...container.querySelectorAll("rect")]
        .filter((r) => r.querySelector("title"))
        .map((r) => -Number(r.getAttribute("y")))
    );
    expect(-tallest).toBeGreaterThan(Math.max(...ys));
  });

  it("thins edge labels to fit a narrow chart", () => {
    atWidth(320);
    const { container } = render(
      <Histogram
        title="t"
        unit="ms"
        bins={40}
        values={Array.from({ length: 400 }, (_, i) => i)}
      />
    );
    const xs = [...container.querySelectorAll('text[y="238"]')].map((t) =>
      Number(t.getAttribute("x"))
    );
    expect(xs.length).toBeGreaterThan(1);
    expect(xs.length).toBeLessThan(bars(container).length);
    for (let i = 1; i < xs.length; i++)
      expect(xs[i] - xs[i - 1]).toBeGreaterThanOrEqual(textWidth("400 ms", 12));
  });

  it("handles one repeated value, negatives and nothing at all", () => {
    const { rerender } = render(<Histogram title="t" values={[5, 5, 5]} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toMatch(/: 3$/);
    rerender(<Histogram title="t" bins={2} values={[-3, -1, 1]} />);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: \u22124 to \u22122: 1, \u22122 to 0: 1, 0 to 2: 1"
    );
    rerender(<Histogram title="Nothing" values={[Number.NaN]} />);
    expect(screen.getByRole("img")).toHaveAccessibleName("Nothing");
  });

  it("survives values at the ends of what a number can hold, and renders on the server", () => {
    const { container } = render(
      <Histogram title="t" values={[-1e308, 1e308, 0, 5e-324]} />
    );
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
    expect(bars(container).length).toBeLessThanOrEqual(200);
    expect(renderToString(<Histogram title="t" values={[1, 2]} />)).toContain(
      "<rect"
    );
  });
});

describe("Timeline", () => {
  const rows = [
    { label: "Sign in", start: 0, end: 60 },
    { label: "Transport", start: 60, end: 95, highlight: true }
  ];
  const spans = (container: HTMLElement) =>
    [...container.querySelectorAll("rect")].filter((r) =>
      r.querySelector("title")
    );

  it("names when every step starts and ends, and how long it took", () => {
    render(<Timeline title="Join" unit="ms" rows={rows} />);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Join: Sign in: 0 to 60 ms (60 ms); Transport: 60 to 95 ms (35 ms)"
    );
  });

  it("draws each step from its start to its end, top to bottom, with a title", () => {
    const { container } = render(<Timeline title="t" unit="ms" rows={rows} />);
    const [a, b] = spans(container);
    const end = Number(a.getAttribute("x")) + Number(a.getAttribute("width"));
    expect(Number(b.getAttribute("x"))).toBeCloseTo(end);
    expect(Number(b.getAttribute("y"))).toBeGreaterThan(
      Number(a.getAttribute("y"))
    );
    expect(b.querySelector("title")).toHaveTextContent(
      "Transport: 60 to 95 ms (35 ms)"
    );
  });

  it("puts the highlight in the accent and the rest in grey, and writes each length", () => {
    const { container } = render(<Timeline title="t" unit="ms" rows={rows} />);
    expect(spans(container).map((r) => r.getAttribute("class"))).toEqual([
      "fill-(--gryt-chart-muted)",
      "fill-(--gryt-chart-accent)"
    ]);
    expect(screen.getByText("Transport")).toHaveClass("font-semibold");
    const written = [
      ...container.querySelectorAll("text.fill-gryt-text.tabular-nums")
    ];
    expect(written.map((t) => t.textContent)).toEqual(["60 ms", "35 ms"]);
  });

  it("puts every span in the accent when none is highlighted", () => {
    const { container } = render(
      <Timeline
        title="t"
        rows={rows.map(({ label, start, end }) => ({ label, start, end }))}
      />
    );
    expect(
      new Set(spans(container).map((r) => r.getAttribute("class")))
    ).toEqual(new Set(["fill-(--gryt-chart-accent)"]));
    expect(screen.getByText("Transport")).not.toHaveClass("font-semibold");
  });

  it("swaps reversed ends, leaves out rows that aren't finite, and keeps a zero-length step visible", () => {
    const { container } = render(
      <Timeline
        title="t"
        rows={[
          { label: "a", start: 9, end: 3 },
          { label: "b", start: Number.NaN, end: 3 },
          { label: "d", start: 1, end: Number.POSITIVE_INFINITY },
          { label: "c", start: 5, end: 5 }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: a: 3 to 9 (6); c: 5 to 5 (0)"
    );
    expect(Number(spans(container)[1].getAttribute("width"))).toBe(2);
  });

  it("writes a negative start as it is and draws it from 0", () => {
    const { container } = render(
      <Timeline
        title="t"
        rows={[
          { label: "a", start: -20, end: 30 },
          { label: "b", start: 0, end: 30 }
        ]}
      />
    );
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "t: a: \u221220 to 30 (50); b: 0 to 30 (30)"
    );
    const [a, b] = spans(container);
    expect(a.getAttribute("x")).toBe(b.getAttribute("x"));
    expect(a.getAttribute("width")).toBe(b.getAttribute("width"));
    expect(screen.getByText("50")).toBeInTheDocument();
  });

  it("survives ends at the limits of a number", () => {
    const { container } = render(
      <Timeline title="t" rows={[{ label: "a", start: -1e308, end: 1e308 }]} />
    );
    expect(container.innerHTML).not.toMatch(/NaN|Infinity|\u221e/);
  });

  it("renders on the server", () => {
    expect(renderToString(<Timeline title="t" rows={rows} />)).toContain(
      "<rect"
    );
  });
});
