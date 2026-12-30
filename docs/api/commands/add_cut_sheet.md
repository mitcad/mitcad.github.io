# `add_cut_sheet`

Adds a cut sheet to a component's Drawings folder (the root's when left out): its material's size and the parts it starts with, laid out.

A command of [Cut sheets](../topics/cut-sheets.md). Run as `{"cmd": "add_cut_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` | array of string or object |  |  | no | The bodies it starts with as parts: each a body's uid or name, or {"body", "occurrence", "count", "grain", "coped"} with the occurrence path that places it, how many of it (the command's count when left out), its grain (length, width or free; a BUILD panel's own, else free, when left out) and, for the template of a coped tube end to wrap round the tube, the end (a or b) |
| `component` | string |  |  | no | The component (uid or name) |
| `count` | integer |  |  | no | How many of each |
| `cutting` | object |  |  | no | The plasma torch's settings of the cut sheet's grbl program; add_cut_sheet: each left out takes its default, edit_cut_sheet: each left out stays as it is |
| `edge` | number or string | mm |  | no | The room from the sheet's edges when it is not gap; mm or an expression |
| `flat` | boolean |  | `false` | no | Each body's Flat Pattern as its part (its developed blank, outline and bend lines) instead of a face's outline; a sheet-metal body only, and no face |
| `gap` | number or string | mm |  | no | The room between two cuts and from the edges; as nested last when left out, else 5 mm; mm or an expression |
| `grain` | one of `width`, `height` |  |  | no | Which way the material's grain runs; along the width by default |
| `height` | number or string | mm |  | no | The material's height (default 300); mm or an expression |
| `kerf` | number or string or null | mm |  | no | The width the cut takes away, mm (0 to 10; 0: none) or an expression, for every part; null: From Rules, each part's own Sheet Rules' kerf. Outer outlines are cut half of it outside, holes half of it inside |
| `name` | string |  |  | no | Its name; default the next free one |
| `nest` | boolean |  | `false` | no | The parts nested by their outlines; those that do not fit go on to further cut sheets of the same size |
| `offcut` | object |  |  | no | The offcut the first sheet is cut from: a closed sketch profile without holes; further sheets are width by height |
| `sheets` | integer |  |  | no | The most sheets the parts may take (an offcut not counted); as many as needed when left out |
| `width` | number or string | mm |  | no | The material's width (default 600); mm or an expression |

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

drawing, name, component, parts (their ids), sheets (each cut sheet made with its drawing, name, how many parts it has and how much of it they cover), warnings.

`drawing`, `name`, `component`, `parts` (their ids), `sheets` (as `nest_cut_sheet`'s), `warnings`; undo step `Add CutSheet1`

## In the reference

```json
[{"cmd": "add_cut_sheet", "width": 600, "height": 300,
  "bodies": ["Rib 3", "Spar"], "count": 2},
 {"cmd": "edit_cut_sheet_part", "drawing": "CutSheet1", "part": 2, "turn": 90},
 {"cmd": "export_cut_sheet", "drawing": "CutSheet1", "path": "ribs.dxf", "labels": true}]
```

## Also described in

- [Commands › add_flat_pack](../topics/commands.md#add_flat_pack)
- [Commands › nest_cut_sheet](../topics/commands.md#nest_cut_sheet)
- [Bills of Materials](../topics/bills-of-materials.md)
- [Cut sheets](../topics/cut-sheets.md)
- [Cut sheets › Flat Pattern parts, marks and tears](../topics/cut-sheets.md#flat-pattern-parts-marks-and-tears)
- [Cut sheets › Kerf compensation on cut sheets](../topics/cut-sheets.md#kerf-compensation-on-cut-sheets)
- [Cut sheets › Cutting a cut sheet with a plasma torch](../topics/cut-sheets.md#cutting-a-cut-sheet-with-a-plasma-torch)
- [Panelize › Panelize's Sheet Parts](../topics/panelize.md#panelizes-sheet-parts)
