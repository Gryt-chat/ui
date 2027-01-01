---
"@gryt/ui": minor
---

New `BarChart`, `PairedBarChart` and `PieChart`, drawn in SVG with no chart library. The bar charts draw columns by default and take `orientation="horizontal"` for bars. Each value is written on its bar, a bar can carry a whisker for a p95 or a range, and any unit works. `PairedBarChart` puts a before and an after side by side. `placeholder` puts a dashed "example data" band above a chart. Charts lay out at their container's width down to 320 px. Pie slices use four new colour tokens, `--gryt-chart-1` to `--gryt-chart-4`, with their own steps in `.light`.
