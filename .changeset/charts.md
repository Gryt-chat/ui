---
"@gryt/ui": minor
---

New `BarChart` and `PairedBarChart`, drawn in SVG with no chart library. Both draw columns by default and take `orientation="horizontal"` for bars. Each value is written on its bar, a bar can carry a whisker for a p95 or a range, and any unit works. `PairedBarChart` puts a before and an after side by side. `placeholder` marks a chart and its caption as example data. Charts lay out at their container's width down to 320 px.
