# `apply_drawing_table_format`

Apply Template Format: a table placed before takes its sheet template's format for its kind, every setting and its letters' height, its rows from its own view; it stays where it is unless the format is docked. Refused when the template keeps no format for its kind. One undo step.

A command of [Table formats kept in the sheet template](../topics/table-formats-kept-in-the-sheet-template.md). Run as `{"cmd": "apply_drawing_table_format", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `annotation` | integer |  |  | yes | The table, by its annotation id |
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |

## Example

```json
{
  "annotation": 3,
  "cmd": "apply_drawing_table_format",
  "drawing": "D1"
}
```

## Result

drawing, annotation.

`drawing`, `annotation`; the table takes the template's format for its kind, every setting and its letters' height (a column format the template lacks cleared), its rows from its own view; it keeps its place, its header row put on the other side keeping its grid's lower left corner as Header Row does, and is docked only when the format is; undo step `Apply template format to Bill of Materials 3 of Drawing1`. Refused when the sheet's template keeps no format for its kind ("the sheet's template keeps no format for a Bill of Materials: …")

## Refusals and errors

- Refused when the sheet's template keeps no format for its kind ("the sheet's template keeps no format for a Bill of Materials: …")
- Refused when the template keeps no format for its kind.

## In the reference

```json
{"cmd": "save_drawing_table_format", "drawing": "D1", "annotation": 3}
{"cmd": "apply_drawing_table_format", "drawing": "D1", "annotation": 1}
```

- **Unchanged.** Tables already on a sheet keep their settings when its template's formats change or another template is chosen, until `apply_drawing_table_format`. The built-in ISO, ANSI and Blank templates keep no formats.

## Also described in

- [Table formats kept in the sheet template](../topics/table-formats-kept-in-the-sheet-template.md)
- [Inspection balloons, fiducials and inspection tables](../topics/inspection-balloons-fiducials-and-inspection-tables.md)
