# `add_cut_sheet`

Adds a cut sheet to a component's Drawings folder (the root's when left out): its material's size and the parts it starts with, laid out.

A command of [Cut sheets](../topics/cut-sheets.md). Run as `{"cmd": "add_cut_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` | array of string or object |  |  | no | The bodies it starts with as parts: each a body's uid or name, or {"body", "occurrence", "count"} with the occurrence path that places it and how many of it (the command's count when left out) |
| `component` | string |  |  | no | The component (uid or name) |
| `count` | integer |  |  | no | How many of each |
| `cutting` | object |  |  | no | The plasma torch's settings of the cut sheet's grbl program; add_cut_sheet: each left out takes its default, edit_cut_sheet: each left out stays as it is |
| `flat` | boolean |  | `false` | no | Each body's Flat Pattern as its part (its developed blank, outline and bend lines) instead of a face's outline; a sheet-metal body only, and no face |
| `gap` | number | mm |  | no | The room between nested parts and from the edges, mm; 5 when left out |
| `height` | number | mm |  | no | The material's height, mm (default 300) |
| `kerf` | number | mm |  | no | The cutting beam's width, mm (0 to 10): the export moves outer outlines out and holes in by half of it |
| `name` | string |  |  | no | Its name; default the next free one |
| `nest` | boolean |  | `false` | no | The parts placed by simple automatic nesting |
| `width` | number | mm |  | no | The material's width, mm (default 600) |

## Example

```json
{
  "cmd": "add_cut_sheet",
  "height": 1220,
  "name": "Plywood 12",
  "width": 2440
}
```

```json
{
  "bodies": [
    "Side",
    {
      "body": "Shelf",
      "occurrence": "O2"
    }
  ],
  "cmd": "add_cut_sheet",
  "count": 2
}
```

## Result

drawing, name, component, parts (their ids), warnings.

`drawing`, `name`, `component`, `parts` (their ids), `warnings`; undo step `Add CutSheet1`

## In the reference

Example:

```json
[{"cmd": "add_cut_sheet", "width": 600, "height": 300,
  "bodies": ["Rib 3", "Spar"], "count": 2},
 {"cmd": "edit_cut_sheet_part", "drawing": "CutSheet1", "part": 2, "turn": 90},
 {"cmd": "export_cut_sheet", "drawing": "CutSheet1", "path": "ribs.dxf", "labels": true}]
```

Classes: the commands and the query are the model's, `export_cut_sheet` writes a file; MCP's `model_export` takes `cut_sheet` (and `labels`) to write one as DXF or SVG.

## Also described in

- [Panelize's Sheet Parts](../topics/panelizes-sheet-parts.md)
- [Cut sheets](../topics/cut-sheets.md)
- [Bill of Materials kinds and the Sheet Metal list](../topics/bill-of-materials-kinds-and-the-sheet-metal-list.md)
- [Sheet process profiles › Cut sheets: kerf compensation and nesting](../topics/sheet-process-profiles.md#cut-sheets-kerf-compensation-and-nesting)
- [Sheet process profiles › Flat Pack](../topics/sheet-process-profiles.md#flat-pack)
- [Cutting a cut sheet with a plasma torch](../topics/cutting-a-cut-sheet-with-a-plasma-torch.md)
