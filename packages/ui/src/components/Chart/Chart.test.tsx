import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BarChart, PairedBarChart } from "./BarChart";
import { formatValue, niceScale } from "./chartScale";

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
    expect(bars).toEqual(["fill-gryt-muted opacity-45", "fill-gryt-accent"]);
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

  it("draws columns when vertical", () => {
    render(
      <BarChart
        title="Startup"
        unit="s"
        orientation="vertical"
        rows={[{ label: "Cold", value: 1.4 }]}
      />
    );
    expect(screen.getByText("1.4 s")).toBeInTheDocument();
    expect(screen.getByText("Cold")).toBeInTheDocument();
  });

  it("stamps placeholder numbers on the chart, the caption and the name", () => {
    const { container } = render(
      <BarChart title="CPU in a call" unit="%" placeholder rows={memory} />
    );
    expect(
      container.querySelectorAll("svg text.fill-gryt-danger-11")
    ).toHaveLength(1);
    expect(container.querySelector("figcaption")).toHaveTextContent(
      "Example data, not measured yet"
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

describe("PairedBarChart", () => {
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

describe("chart scale and values", () => {
  it("rounds the axis to a step that reads well", () => {
    expect(niceScale(56.25)).toEqual({ max: 60, step: 20 });
    expect(niceScale(448)).toEqual({ max: 500, step: 100 });
    expect(niceScale(0)).toEqual({ max: 1, step: 1 });
  });

  it("puts a unit after the number, with no space before a percent", () => {
    expect(formatValue(1234.56, { unit: "kbps" })).toBe("1,234.6 kbps");
    expect(formatValue(12, { unit: "%" })).toBe("12%");
    expect(formatValue(0.5, { unit: "s", format: (v) => v.toFixed(2) })).toBe(
      "0.50 s"
    );
  });
});
