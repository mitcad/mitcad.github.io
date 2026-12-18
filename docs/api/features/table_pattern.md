# `table_pattern`

A copy per row of a design table (`objects`, `table`, `placement`, `variables`: columns to parameters; row k is `inst<k>`, mount frame `row<k>`), at the row's place and built with the row's parameter values.

A feature definition of type `table_pattern` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Table Pattern: table_pattern](../topics/table-pattern-table_pattern.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "objects": {
      "features": [
        "F4"
      ],
      "type": "features"
    },
    "placement": {
      "x": "X",
      "y": "Y"
    },
    "table": "Pockets",
    "type": "table_pattern",
    "variables": {
      "W": "Pocket_W"
    }
  }
}
```

## In the reference

```json
{"type": "table_pattern", "objects": {"type": "features", "features": ["F4"]}, "table": "Pockets", "placement": {"x": "X", "y": "Y"}, "variables": {"W": "Pocket_W"}}
```

A copy per row of a design table (`objects`, `table`, `placement`, `variables`: columns to parameters; row k is `inst<k>`, mount frame `row<k>`), at the row's place and built with the row's parameter values. Fields, rows that fail and limits: docs/table-patterns.md.
