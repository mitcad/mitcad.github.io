# `table_pattern`

A copy per row of a design table, at the row's place and built with the row's parameter values:

A feature definition of type `table_pattern` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › Patterns › table_pattern](../topics/feature-definitions.md#table_pattern).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `objects` |  |  |  |  | features (each copy built again with its row's values) or bodies (copied as they are, no `variables`), as a pattern's. |
| `table` |  |  |  |  | the name of a table of the design. |
| `placement` |  |  |  |  | the columns of each row's place and turn, and the frame and anchor they are measured in. |
| `variables` |  |  |  |  | columns to parameters, `{"W": "Pocket_W"}`, each under the slot `variables.<column>`. |
| `suppressed_elements` |  |  |  |  | rows left out, by their numbers (from 1). |
| `combine`, `combine_any` |  |  |  |  | (bodies, and patterns of bodies among the features): as a rectangular pattern's (Patterns): each row's copy that touches its original is joined to it, the body keeps its id, a copy that touches… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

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

A copy per row of a design table, at the row's place and built with the row's parameter values:

- `objects`: features (each copy built again with its row's values) or bodies (copied as they are, no `variables`), as a pattern's.
- `table`: the name of a table of the design.
- `placement`: the columns of each row's place and turn, and the frame and anchor they are measured in.
- `variables`: columns to parameters, `{"W": "Pocket_W"}`, each under the slot `variables.<column>`.
- `suppressed_elements`: rows left out, by their numbers (from 1).
- A feature whose suppression condition holds with a row's values is left out of that row's copy. The pattern is made again when a cell of a table that such a condition reads changes, in the undo step of the table's edit.
- `combine` and `combine_any` (bodies, and patterns of bodies among the features): as a rectangular pattern's ([Patterns](../topics/feature-definitions.md#patterns)): each row's copy that touches its original is joined to it, the body keeps its id, a copy that touches nothing stays a body of its own (`<pattern>.b<k>`). Features refuse `combine` (`combine applies to bodies and patterns of bodies only`); `combine_any` needs `combine`.

The `threads` query lists a tapped hole's thread on a row's copy with the row's length, offset and custom size, and a cosmetic Thread feature on each copy of it or of its body, but for a row that leaves the thread out. A hole callout on a row's copy of a hole writes the row's sizes, and counts the copies of the same sizes ([Hole callouts and the reference look](../topics/hole-callouts-and-the-reference-look.md)).

Row k's copy is `inst<k>`, its mount frame `row<k>` (a joint origin on `{"mount": "F9:mount(row2)"}` follows row 2). Fields, rows that fail and limits: docs/table-patterns.md. Its preview lists `element_points` as the other patterns' do. A copy that lands on its original is kept.

The pattern is made again when a cell changes in its table, or in another table that a parameter following the row's values looks its value up in (`Head = XLOOKUP(Size; Screws.Size; Screws.dk)` with a column that sets `Size`), in the undo step of the table's edit. So it is when the expression or the limits of a parameter that follows the row's values change, also where its value in the design stays.
