# `drafting_edit_dim_style`

Sets dimension variables of a drawing's 2D drafting dimension style in one undo step, by their DXF names: DIMTXT, DIMASZ, DIMEXO, DIMEXE, DIMGAP, DIMSCALE, DIMDEC, DIMZIN, DIMTOL with DIMTP and DIMTM, DIMLIM, DIMTDEC, DIMTZIN and the others Dimension Override takes; all checked first. The style's dimensions are drawn again with them; one with an override of a variable keeps its own. Lengths in the drawing's unit.

A command of [2D drafting › A dimension style's own variables › `drafting_edit_dim_style`](../topics/2d-drafting.md#drafting_edit_dim_style). Run as `{"cmd": "drafting_edit_dim_style", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `set` | object |  |  | yes | Variables by their DXF names with their values: numbers (0 or 1 for a switch such as DIMTOL), the DIMPOST text, the DIMDSEP character |
| `style` | string |  |  | no | The dimension style, by name or handle; left out, the current one |

## Example

```json
{
  "cmd": "drafting_edit_dim_style",
  "drawing": "D1",
  "set": {
    "DIMTM": 0.05,
    "DIMTOL": 1,
    "DIMTP": 0.1,
    "DIMTXT": 3.5
  },
  "style": "Standard"
}
```

## Result

drawing, style, name, variables, redrawn.

## In the reference

```json
{"cmd": "drafting_edit_dim_style", "drawing": "D1", "style": "Standard",
 "set": {"DIMTXT": 3.5, "DIMTOL": 1, "DIMTP": 0.1, "DIMTM": 0.05}}
```

- `style` by name (without case) or handle; left out, the current one. `set`: at least one variable by its DXF name (any case) with its value, a number, or a text (DIMPOST's, DIMDSEP's character; a number typed as a text is read as one); all checked before anything changes.
- One undo step, `Edit dimension style Standard of Drawing1`. Answer: `drawing`, `style` (its handle), `name`, `variables` (as `drafting_dim_styles` gives them), `redrawn` (how many dimensions lost their file's block).
