# Limits for the Manufacturing Check

What a shop can cut and bend out of a sheet, kept with the Sheet Rules for the [Manufacturing check](../topics/manufacturing-check.md). Nothing here changes a sheet's shape.

```json
{"type": "sheet_rules", "thickness": 2, "bend_radius": 3, "…": "…",
 "manufacturing": {"hole_to_bend": {"times": 2.5}, "smallest_hole": {"length": 3},
                   "largest_blank": {"width": 1250, "length": 2500}, "longest_bend": 1200}}
```

| Field | Meaning | Left out |
|---|---|---|
| `hole_to_bend` | The least distance from a hole to where a bend starts. | 2 thicknesses |
| `hole_to_edge` | The least material between a hole and the sheet's edge. | 1.5 thicknesses |
| `smallest_hole` | The smallest hole or slot, across it. | 1 thickness |
| `smallest_web` | The least material between two holes. | 1 thickness |
| `largest_blank` | `{"width", "length"}`: the largest sheet the machine takes, either way round. | not checked |
| `longest_bend` | The longest bend the press makes. | not checked |

Each of the first four is `{"times": …}`, a multiple of the thickness, or `{"length": …}`. The values are parameter inputs as the rules' others (slots `manufacturing.hole_to_bend.times`, `manufacturing.longest_bend`, …) and each is more than 0, the two distances `hole_to_bend` and `hole_to_edge` at least 0. Rules without the field, in files saved before it was there too, read as the defaults, and the file keeps none. The rules of the [library](../topics/insert-sheet-parts.md#the-sheet-rules-library) have them as well.
