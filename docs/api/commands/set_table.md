# `set_table`

Creates or replaces a table that expressions look values up in (Table.Column, XLOOKUP).

A command of [Tables](../topics/tables.md). Run as `{"cmd": "set_table", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The table's name, by the parameter name rules |
| `table` | object |  |  | yes | Its content |

## Example

```json
{
  "cmd": "set_table",
  "name": "Screws",
  "table": {
    "columns": [
      {
        "name": "Size",
        "unit": "Text"
      },
      {
        "name": "dk",
        "unit": "mm"
      }
    ],
    "rows": [
      [
        "M5",
        8.5
      ],
      [
        "M6",
        10
      ]
    ]
  }
}
```

## Result

changed (the parameters whose values changed), moves.

`changed`: the parameters whose values changed; `moves`: the configuration options it moved ([Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)); creates the table or replaces it; one undo step `Edit Table <name>`, none for the same table

## Refusals and errors

- When one of them would fail (a key the table does not have, a column of another kind) the command is refused with that parameter and its error, and nothing changes; a column that a parameter, a table pattern, an explode step, a CAM value or a dimension of a drawing sketch uses cannot be left out (`column Screws.dk is used by HeadDia`).
- `delete_table`, and `set_table` without a column they read, are refused naming each in words (`table Looks is used by the appearance of Body1`, `… by the formula of Wall`, `… by the name of the component Panel Oak`, `… by an Equation Curve of Sketch1`, `… by EquationCurve1`, `… by the option Length of slide`).
- A rename of the table or the column is written into it in the same undo step, a changed cell gives the constraint its new size in that step, and `delete_table`, and `set_table` without the column, are refused with the drawing (`table Sizes is used by a dimensional constraint of the drawing Drawing1`; one of another component than the root: `… Drawing1 in Bracket`).

## In the reference

A design keeps named tables of data (screw sizes, standard dimensions) that parameter expressions look values up in with `Table.Column` and the lookup functions `XLOOKUP`, `MATCH` and `INDEX` (the design is docs/table-lookups.md):

- **Edits re-evaluate.** `set_table` re-evaluates every parameter that uses the table, and the parameters that depend on them, in one step. When one of them would fail (a key the table does not have, a column of another kind) the command is refused with that parameter and its error, and nothing changes; a column that a parameter, a table pattern, an explode step, a CAM value or a dimension of a drawing sketch uses cannot be left out (`column Screws.dk is used by HeadDia`). The features then recompute by the usual rule: only those whose parameters changed value, so an edit that changes no used value recomputes nothing. What reads the table itself, without a parameter between, follows in the same undo step: table patterns, Equation Curves of sketches and 3D Equation Curves (their formulas and ranges) with the features after them, and the options of a linked design (`link_messages` in the answer, as for a parameter edit); an edit of another table evaluates none of them. A pattern whose rows or parameter steps give copies values of their own is made again when those are looked up in the table. An edit that takes an option's value out of its column moves the option ([Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)).
- **Formulas beside the parameters** count as uses too: the expressions of bindings (appearance, material, visibility, suppression), of purchased items and of the form, the formulas of names, the formulas and ranges of Equation Curves in sketches and of 3D Equation Curves, and the options of linked designs bound to this design's values. A rename rewrites them in its undo step. `delete_table`, and `set_table` without a column they read, are refused naming each in words (`table Looks is used by the appearance of Body1`, `… by the formula of Wall`, `… by the name of the component Panel Oak`, `… by an Equation Curve of Sketch1`, `… by EquationCurve1`, `… by the option Length of slide`).
- **Drawings.** The expression of a 2D drafting's dimensional constraint can look a value up itself. A rename of the table or the column is written into it in the same undo step, a changed cell gives the constraint its new size in that step, and `delete_table`, and `set_table` without the column, are refused with the drawing (`table Sizes is used by a dimensional constraint of the drawing Drawing1`; one of another component than the root: `… Drawing1 in Bracket`).

## Also described in

- [Tables](../topics/tables.md)
- [Tables › Tables as CSV](../topics/tables.md#tables-as-csv)
- [Configurations: options, rows and rules › Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)
- [Drawing sketches](../topics/drawing-sketches.md)
