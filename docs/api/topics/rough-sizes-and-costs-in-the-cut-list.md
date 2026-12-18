# Rough sizes and costs in the cut list

- `allowance` (`{"length", "width", "thickness"}`, mm, each zero or more, left out zero): what the rough stock of a wooden part adds to its finished size. A timber row adds `rough`: `{length, width, thickness}`, its length and section each with its allowance. A sheet adds `rough`: `{width, height, thickness}`, the length allowance along its grain (its `grain` side), the width allowance across it. Below zero: "the allowances must be zero or more".
- `prices` (`[{"source", "per", "price"}]`): a price per running metre (`per` `m`), square metre (`m2`) or cubic metre (`m3`) of a source's parts, or of every source's without `source`, in the design's currency (a plain number, zero or more; below zero: "a price must be zero or more"). Each row and sheet adds `cost`: by the first price of its source, else the first without a source, whose unit it has (a row has running metres, a profiled board's row its covered area, a timber row its volume; a sheet its area and volume), its quantity's amount times the price; null when no price fits. The answer adds `cost`, the sum of the rows' and sheets' costs.

```json
{"query": "build_cut_list", "allowance": {"length": 50, "width": 10, "thickness": 2},
 "prices": [{"per": "m2", "price": 10}, {"source": "S1", "per": "m3", "price": 450}, {"per": "m", "price": 3}]}
```

The sheets' and timber rows' volume and board feet were there already (*Panels in the cut list and wood grain*). The parts library also gains an MDF sheet (`mdf`, 3 to 30 mm, 1220 x 2440, 1220 x 2800 and 2070 x 2800 sheets; docs/libraries.md) beside its plywood, OSB and chipboard.
