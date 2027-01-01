---
"@gryt/ui": patch
---

StackedBarChart scales every row by the same factor when totals pass 1e300, so rows stay comparable and the axis shows real numbers. The dashed "example data" outline uses a new `--gryt-chart-placeholder` token, which reaches 3:1 in the light theme too.
