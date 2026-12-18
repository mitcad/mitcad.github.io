# Nest Parts

GitHub mitcad/: a woodworking shop cuts its parts on a CNC router and needs one layout for the machine and for finding the parts on jobs of more than 50 stock sheets. A nest lays parts of the design out on stock sheets; the layout is kept with the design's CAM, each sheet gets a milling setup of its own, and the job's PDF has a page per sheet. Parts from several designs are collected in one job design first with Insert Component or Choose Linked Parts… ("Nest Parts").

| Command | Fields | Result |
|---|---|---|
| `nest_parts` | `nest` (left out: a new nest), `name`, `parts`, `stocks`, `spacing` (mm, 6), `edge` (mm, 10), `thickness` (mm; null or left out: the parts' most common), `template` (a setup's id or name) | `{nest, thickness, sheets, setups, copies, issues, warnings}` |
| `delete_nest` | `nest` | `{nest}` |
| `export_nest_pdf` | `nest`, `path` | `{path, nest, pages, copies}` |

| Query | Fields | Result |
|---|---|---|
| `cam_nests` |  | `{nests}`: each nest as kept (below) with `setups`: per sheet `{sheet, setup, setup_name}` (`setup` null when its setup was deleted) |

A part is `{body, occurrence, count, face, grain}`: a body as the occurrence from the root places it (left out for the root's bodies and a component placed once), `count` copies (1), the planar face machined from above (its largest when left out) and its grain: `length` (along the longer side of its outline's box), `width` (the shorter side) or `free`; left out, a BUILD panel's grain (its record's, else along its longer side, as the Cut List has it), else free. A stock is `{"kind": "rectangle", width, height, count, grain}` (as many as needed when `count` is left out) or `{"kind": "offcut", sketch, region, grain}`, a sketch's closed profile without holes; `grain` is `width` (the default) or `height`.

`nest_parts` works the layout out and keeps it as it is, one undo step (`Nest Parts`):

- Each part is seen along its face as a cut sheet's part is (the body's silhouette along the face's normal), and its outer outline is packed: pockets and blind holes are machining of the blank, not cuts of the outline. Its thickness is its extent along the normal; it has one nominal thickness when a planar face faces up at its top and one down at its bottom (within 0.01 mm). The job has one thickness: `thickness`, else the parts' most common one.
- The packing: the parts largest first, each on the first sheet in use where it fits at its lowest, then leftmost place, `spacing` from every other part and `edge` from its stock's boundary, its material within the stock's contour (a concave offcut too). Offcuts are in use from the start, so they fill before new sheets are taken; a new sheet is the stock size left that the parts that follow fill best. A part with grain turns only so that its grain runs along its stock's; a free part takes any quarter turn. Stocks of both grains are packed one grain at a time, the offcuts' grain first.
- `issues` lists what is not placed, one entry per part and reason, `{part, name, copies, kind, message}`: `thickness` (another thickness than the job's), `no_nominal_thickness`, `fits_no_stock` (larger than every stock, with its grain and the edge clearance), `no_stock_left` (the counted stock ran out) and `unreadable` (its body or outline cannot be worked out); `warnings` gives them in words.
- The sheets are `S01`, `S02`, … in the order taken (`S001` from 100 sheets on); they lie side by side right of the design, their undersides at Z 0, each copy's body there with its machined face up. A copy's key is its sheet's id and its number on the sheet in reading order (`S03-7`).
- Each sheet has a milling setup named by the nest and the sheet's id (`Nest 1 S03`, `nest` `{nest, sheet}` in `cam_setups`): nested again, a sheet's setup that is there keeps its operations, a new one copies `template`'s machine, post settings and operations (none: a new setup's defaults), and the setups of sheets no longer there are deleted. A nest setup's bodies are the copies on its sheet where the layout places them and its stock is the sheet's box, as thick as the job (its own `bodies` and `stock` are not used). An operation's face, edges, sketch or point is picked on a part's source in the design; on the sheet it machines every copy of that source there, and adds nothing on a sheet without one, so that one operation suits every sheet. Generate, Simulate and Post Process work on the setup as on any other; its work zero is the stock's top corner at the lowest X and Y unless it is changed.

A nest as kept: `{id, name, parts, stocks, spacing, edge, thickness, layout}`, the layout `{thickness, sheets, copies, issues}`, a sheet `{id, stock, contour, origin}` (the stock's index, its contour in the sheet's coordinates, where the sheet's corner lies in the design), a copy `{key, part, body, occurrence, name, sheet, face, size, rotation, at, placement}`: its source, its name (its component's when the body is its component's only one, else `Component/Body`, a root body's own), its cut size (length, width, thickness, mm), its turn (degrees) and place on the sheet, and `placement`, from its body's component's coordinates to its place in the design (`{linear, translation}`). The design file keeps it in its `cam` section; reopening gives the same layout.

`export_nest_pdf` writes the job as one PDF, a page (A3 landscape) per sheet in the sheets' order: the title (the nest's name and the sheet's id), the stock and its grain, the stock's contour and the parts to scale, each part's key, name and cut size (in the design's length unit) inside it when they fit, else its key alone, and a list of every key on the page with its part's name and cut size. A part whose outline changed since it was nested is refused in words: nest the parts again.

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
