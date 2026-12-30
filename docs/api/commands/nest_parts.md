# `nest_parts`

Nests parts of the design on stock sheets for a CNC router and keeps the layout with the design: each part seen along its machined face, its outer outline packed on the stock with the spacing between parts and the clearance from the stock's edges, turned only along the stock's grain when it has one; one job thickness, parts of another thickness or without a flat top and underside listed. Each sheet (S01, S02, ...) gets a milling setup of its own named by the nest and the sheet; new setups copy the template setup's machine, post settings and operations. A new nest when nest is left out, else the nest given nested again with the fields given changed. One undo step.

A command of [Nest Parts](../topics/nest-parts.md). Run as `{"cmd": "nest_parts", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `edge` | number or string | mm |  | no | Between a part and its stock's boundary; 10 mm when left out; mm or an expression |
| `name` | string |  |  | no | Its name; Nest 1, Nest 2, ... for a new nest |
| `nest` | integer |  |  | no | The nest to nest again; a new nest when left out |
| `parts` | array of object |  |  | no | The parts with their counts |
| `places` | array of object | mm |  | no | Fixed places, one per copy of each part: nothing is packed, every copy lies on one sheet of the first stock (a rectangle) where its place puts it. Each {part (the part's index), middle ([x, y] mm from the stock's lower left corner: where the middle of the copy's outline box goes), rotation (degrees counter-clockwise about that middle, 0 when left out)}. An empty list takes the places away; left out, a nest nested again keeps them unless parts are given |
| `spacing` | number or string | mm |  | no | Between parts; 6 mm when left out; mm or an expression |
| `stocks` | array of object |  |  | no | The stock: rectangles and offcuts |
| `template` | integer or string |  |  | no | A setup (its id or name) whose machine, post settings and operations the new sheets' setups copy |
| `thickness` | number or string or null | mm |  | no | The job's thickness, mm or an expression; null or left out for the parts' most common one |

## Example

```json
{
  "cmd": "nest_parts",
  "parts": [
    {
      "body": "F2.b0",
      "count": 4,
      "grain": "length"
    }
  ],
  "spacing": 8,
  "stocks": [
    {
      "height": 1220,
      "kind": "rectangle",
      "width": 2440
    }
  ]
}
```

## Result

nest, thickness, sheets, used (how much of each sheet the parts cover, 0 to 1), setups, copies, issues, warnings.

`{nest, thickness, sheets, used, setups, copies, issues, warnings}` (`used`: how much of each sheet its parts cover, 0 to 1); undo step `Nest Parts`. Refused: no part ("A nest needs a part."), no stock ("A nest needs a stock sheet or an offcut."), an unknown nest ("There is no such nest.")

## Refusals and errors

- Refused: no part ("A nest needs a part."), no stock ("A nest needs a stock sheet or an offcut."), an unknown nest ("There is no such nest.")

## In the reference

```json
{"cmd": "nest_parts",
 "parts": [{"body": "F2.b0", "occurrence": "O1", "count": 2, "grain": "length"},
           {"body": "F9.b0", "count": 6}],
 "stocks": [{"kind": "rectangle", "width": 2440, "height": 1220, "count": 4},
            {"kind": "rectangle", "width": 1220, "height": 610, "grain": "height"},
            {"kind": "offcut", "sketch": "F12", "region": "r{c1[c6,c2],…}"}],
 "spacing": 8, "edge": 10, "template": "Router"}
→ {"nest": 1, "thickness": 18, "sheets": ["S01", "S02"], "used": [0.82, 0.31],
   "setups": [4, 5],
   "copies": 8, "issues": [], "warnings": []}
{"cmd": "export_nest_pdf", "nest": 1, "path": "/jobs/kitchen.pdf"}
→ {"path": "/jobs/kitchen.pdf", "nest": 1, "pages": 2, "copies": 8}
```

## Also described in

- [Wing parts](../topics/wing-parts.md)
- [Insert Sheet Parts › Insert Sheet Parts: Keep Layout](../topics/insert-sheet-parts.md#insert-sheet-parts-keep-layout)
- [Nest Parts](../topics/nest-parts.md)
- [Nest Parts › A nest's layout](../topics/nest-parts.md#a-nests-layout)
- [Nest Parts › A nest's lengths](../topics/nest-parts.md#a-nests-lengths)
- [CAM: Copies of operations and setups](../topics/cam-copies-of-operations-and-setups.md)
