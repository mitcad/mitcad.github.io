# `nest_parts`

Nests parts of the design on stock sheets for a CNC router and keeps the layout with the design: each part seen along its machined face, its outer outline packed on the stock with the spacing between parts and the clearance from the stock's edges, turned only along the stock's grain when it has one; one job thickness, parts of another thickness or without a flat top and underside listed. Each sheet (S01, S02, ...) gets a milling setup of its own named by the nest and the sheet; new setups copy the template setup's machine, post settings and operations. A new nest when nest is left out, else the nest given nested again with the fields given changed. One undo step.

A command of [Nest Parts](../topics/nest-parts.md). Run as `{"cmd": "nest_parts", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `edge` | number | mm |  | no | Between a part and its stock's boundary, mm; 10 when left out |
| `name` | string |  |  | no | Its name; Nest 1, Nest 2, ... for a new nest |
| `nest` | integer |  |  | no | The nest to nest again; a new nest when left out |
| `parts` | array of object |  |  | no | The parts with their counts |
| `spacing` | number | mm |  | no | Between parts, mm; 6 when left out |
| `stocks` | array of object |  |  | no | The stock: rectangles and offcuts |
| `template` | integer or string |  |  | no | A setup (its id or name) whose machine, post settings and operations the new sheets' setups copy |
| `thickness` | number or null | mm |  | no | The job's thickness, mm; null or left out for the parts' most common one |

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

nest, thickness, sheets, setups, copies, issues, warnings.

`{nest, thickness, sheets, setups, copies, issues, warnings}`

## In the reference

`nest_parts` works the layout out and keeps it as it is, one undo step (`Nest Parts`):

- Each part is seen along its face as a cut sheet's part is (the body's silhouette along the face's normal), and its outer outline is packed: pockets and blind holes are machining of the blank, not cuts of the outline. Its thickness is its extent along the normal; it has one nominal thickness when a planar face faces up at its top and one down at its bottom (within 0.01 mm). The job has one thickness: `thickness`, else the parts' most common one.
- The packing: the parts largest first, each on the first sheet in use where it fits at its lowest, then leftmost place, `spacing` from every other part and `edge` from its stock's boundary, its material within the stock's contour (a concave offcut too). Offcuts are in use from the start, so they fill before new sheets are taken; a new sheet is the stock size left that the parts that follow fill best. A part with grain turns only so that its grain runs along its stock's; a free part takes any quarter turn. Stocks of both grains are packed one grain at a time, the offcuts' grain first.
- `issues` lists what is not placed, one entry per part and reason, `{part, name, copies, kind, message}`: `thickness` (another thickness than the job's), `no_nominal_thickness`, `fits_no_stock` (larger than every stock, with its grain and the edge clearance), `no_stock_left` (the counted stock ran out) and `unreadable` (its body or outline cannot be worked out); `warnings` gives them in words.
- The sheets are `S01`, `S02`, … in the order taken (`S001` from 100 sheets on); they lie side by side right of the design, their undersides at Z 0, each copy's body there with its machined face up. A copy's key is its sheet's id and its number on the sheet in reading order (`S03-7`).
- Each sheet has a milling setup named by the nest and the sheet's id (`Nest 1 S03`, `nest` `{nest, sheet}` in `cam_setups`): nested again, a sheet's setup that is there keeps its operations, a new one copies `template`'s machine, post settings and operations (none: a new setup's defaults), and the setups of sheets no longer there are deleted. A nest setup's bodies are the copies on its sheet where the layout places them and its stock is the sheet's box, as thick as the job (its own `bodies` and `stock` are not used). An operation's face, edges, sketch or point is picked on a part's source in the design; on the sheet it machines every copy of that source there, and adds nothing on a sheet without one, so that one operation suits every sheet. Generate, Simulate and Post Process work on the setup as on any other; its work zero is the stock's top corner at the lowest X and Y unless it is changed.

```json
{"cmd": "nest_parts",
 "parts": [{"body": "F2.b0", "occurrence": "O1", "count": 2, "grain": "length"},
           {"body": "F9.b0", "count": 6}],
 "stocks": [{"kind": "rectangle", "width": 2440, "height": 1220, "count": 4},
            {"kind": "rectangle", "width": 1220, "height": 610, "grain": "height"},
            {"kind": "offcut", "sketch": "F12", "region": "r{c1[c6,c2],…}"}],
 "spacing": 8, "edge": 10, "template": "Router"}
→ {"nest": 1, "thickness": 18, "sheets": ["S01", "S02"], "setups": [4, 5],
   "copies": 8, "issues": [], "warnings": []}
{"cmd": "export_nest_pdf", "nest": 1, "path": "/jobs/kitchen.pdf"}
→ {"path": "/jobs/kitchen.pdf", "nest": 1, "pages": 2, "copies": 8}
```

## Also described in

- [Nest Parts](../topics/nest-parts.md)
