# Ratios in percent

A slot whose name ends in `_ratio` (an airfoil's `thickness_ratio`, its pivot's `pivot_ratio`) holds a share as an ordinary unitless parameter, 0.12 for 12 %. Commands take `"12 %"`, `"Thick = 12 %"`, `0.12` or a formula (`"Thick / 2"`) there. The percent sign follows a plain number only: in a formula `%` is the remainder, and `"Thick %"` is refused with how to write it. A bare number is never taken for a percentage: 12 is 1200 %. The `parameters` query gives the fraction.

`evaluate` and `formula_help` read and show a value as such a slot does with `"kind": "ratio"`: `value` is the fraction, `text` the percentage, and `evaluate`'s `expression` a plain number in percent (`0.12` comes back as `12 %`), a formula as it was given.

```json
{"query": "evaluate", "expression": "12,5 %", "kind": "ratio"}
→ {"value": 0.125, "text": "12.5 %", "expression": "12.5 %", "references": [], "table_references": []}
```
