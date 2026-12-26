# `delete_table`

Deletes a table; refused while something uses it (a parameter, a configuration row, a drawing's dimensional constraint).

A command of [Tables](../topics/tables.md). Run as `{"cmd": "delete_table", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The table |

## Example

```json
{
  "cmd": "delete_table",
  "name": "Screws"
}
```

## Result

`{}`; refused while something uses it, naming each (`table Made is used by the rule Made sizes`): a parameter (its expression, a limit, or a column as its allowed values), a table pattern, a configuration row, a rule (`in_table`, or a list of its column), an explode view with a step that reads it (`the explode view Explode1`), a CAM setup or operation with a value that does (`the CAM operation Pocket 1 of Setup 1`), or a dimension of a drawing sketch (`table Sizes is used by a sketch dimension of the drawing Drawing1`); undo step `Delete Table <name>`

## Refusals and errors

- `delete_table`, and `set_table` without a column they read, are refused naming each in words (`table Looks is used by the appearance of Body1`, `… by the formula of Wall`, `… by the name of the component Panel Oak`, `… by an Equation Curve of Sketch1`, `… by EquationCurve1`, `… by the option Length of slide`).
- A rename of the table or the column is written into it in the same undo step, a changed cell gives the constraint its new size in that step, and `delete_table`, and `set_table` without the column, are refused with the drawing (`table Sizes is used by a dimensional constraint of the drawing Drawing1`; one of another component than the root: `… Drawing1 in Bracket`).
- `{}`; refused while something uses it, naming each (`table Made is used by the rule Made sizes`): a parameter (its expression, a limit, or a column as its allowed values), a table pattern, a configuration row, a rule (`in_table`, or a list of its column), an explode view with a step that reads it (`the explode view Explode1`), a CAM setup or operation with a value that does (`the CAM operation Pocket 1 of Setup 1`), or a dimension of a drawing sketch (`table Sizes is used by a sketch dimension of the drawing Drawing1`); undo step `Delete Table <name>`
- Deletes a table; refused while something uses it (a parameter, a configuration row, a drawing's dimensional constraint).

## In the reference

A design keeps named tables of data (screw sizes, standard dimensions) that parameter expressions look values up in with `Table.Column` and the lookup functions `XLOOKUP`, `MATCH` and `INDEX` (the design is docs/table-lookups.md):

- **Formulas beside the parameters** count as uses too: the expressions of bindings (appearance, material, visibility, suppression), of purchased items and of the form, the formulas of names, the formulas and ranges of Equation Curves in sketches and of 3D Equation Curves, and the options of linked designs bound to this design's values. A rename rewrites them in its undo step. `delete_table`, and `set_table` without a column they read, are refused naming each in words (`table Looks is used by the appearance of Body1`, `… by the formula of Wall`, `… by the name of the component Panel Oak`, `… by an Equation Curve of Sketch1`, `… by EquationCurve1`, `… by the option Length of slide`).
- **Drawings.** The expression of a 2D drafting's dimensional constraint can look a value up itself. A rename of the table or the column is written into it in the same undo step, a changed cell gives the constraint its new size in that step, and `delete_table`, and `set_table` without the column, are refused with the drawing (`table Sizes is used by a dimensional constraint of the drawing Drawing1`; one of another component than the root: `… Drawing1 in Bracket`).

## Also described in

- [Tables](../topics/tables.md)
- [Configurations: options, rows and rules › Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)
- [Drawing sketches](../topics/drawing-sketches.md)
- [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md)
