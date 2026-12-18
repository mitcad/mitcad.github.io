# `cut_sheet_cutting`

Gives the cutting paths of a cut sheet for a plasma torch: each part's loops moved by half the kerf, in the order they are cut.

A query of [Cutting a cut sheet with a plasma torch](../topics/cutting-a-cut-sheet-with-a-plasma-torch.md). Asked as `{"query": "cut_sheet_cutting", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
[
  {
    "drawing": "CutSheet1",
    "geometry": false,
    "query": "cut_sheet_cutting"
  },
  {
    "cmd": "edit_cut_sheet",
    "cutting": {
      "feed": 3000
    },
    "drawing": "CutSheet1"
  },
  {
    "cmd": "post_cut_sheet",
    "drawing": "CutSheet1",
    "path": "sheet.nc"
  }
]
```

## Refusals and errors

- Refused in words: a feed of 0 or over 100000 mm/min, a cut height of 0 or less, a pierce height below the cut height, a travel height not above the pierce height or over 1000 mm, a pierce delay outside 0 to 60 s, a lead-in outside 0 to 100 mm (`The pierce height must not be below the cut height.`), and an unknown field.

## In the reference

GitHub mitcad/: sheet-metal Flat Patterns nested on a [cut sheet](../topics/cut-sheets.md) and cut with a plasma torch on a grbl 1.1 controller (*Sheet cutting*, says why this cutter and controller).

**Nesting.** `add_cut_sheet` takes `gap` (mm, 5 when left out): the room between the parts it nests (`"nest": true`) and from the sheet's edges, as `nest_cut_sheet`'s `gap`. With `"flat": true` and each body's `count` it lays sheet-metal parts with their copies out at once:

```json
{"cmd": "add_cut_sheet", "flat": true, "width": 2500, "height": 1250,
 "kerf": 1.5, "nest": true, "gap": 6,
 "bodies": [{"body": "F3.b0", "count": 2}, {"body": "F6.b0", "count": 1}]}
```

**The torch's settings** are kept with the cut sheet (`cutting` in the file; the defaults when left out) and given by the `drawing` query of a cut sheet as `cutting`: `feed` (mm/min, 2000), `pierce_height` (mm, 3.8), `pierce_delay` (s, 0.5), `cut_height` (mm, 1.5), `travel_height` (mm, 10), `lead_in` (the longest lead-in, mm, 4), `units` (`millimetres` or `inches`) and `line_numbers` (false). `add_cut_sheet` takes `cutting` (each field left out its default); `edit_cut_sheet` takes `cutting` with the fields that change (the others stay), one undo step `Edit CutSheet1`. Refused in words: a feed of 0 or over 100000 mm/min, a cut height of 0 or less, a pierce height below the cut height, a travel height not above the pierce height or over 1000 mm, a pierce delay outside 0 to 60 s, a lead-in outside 0 to 100 mm (`The pierce height must not be below the cut height.`), and an unknown field.

Each is cut with the part on the torch's right (outer boundaries clockwise, holes counter-clockwise). The torch pierces in the scrap off the middle of the loop's edge nearest to it (an arc's middle, a whole circle's point opposite its start), along the edge's normal, `lead_in` away or half the way to the next path the normal meets or to the sheet's edge when that is nearer (a small hole is pierced in its middle), and runs straight onto the loop. Bend lines and engraved and scored marks are never cut.

The answer: `drawing`, `name`, `ready` (no problem), `problems` (`{"message", "parts"}`: what keeps the sheet from being cut, in words without names, ids or coordinates, and the parts it concerns), `process` (`plasma`), `controller` (`grbl 1.1`), `settings`, `kerf`, `cuts` (`order` from 1, `part`, `outer`, `pierce`, `start` (where the lead-in meets the loop), `lead_in` and `length` (mm; an arc's length along it), `arcs` (how many of its edges are cut as arcs, `G2`/`G3`; a whole circle two), with `geometry` the `path` from `start` round to `start` in the direction cut, its arcs as points along them), `pierces`, `holes`, `cut_length` (the loops and lead-ins, mm), `travel_length` (the moves with the arc off from the work zero and back, mm), `arc_time` (s: the cuts at the feed and the pierce delays; the moves across depend on the machine) and `left_out` (`bend_lines`, `marks`). The problems:

| Problem | When |
|---|---|
| `Two components overlap: move them apart.` | the parts' material overlaps (the layout's warning) |
| `Two components lie closer together than the kerf: leave more room between them.` | the parts' paths, moved half the kerf out, overlap |
| `A component reaches past the edge of the sheet: move it onto the sheet or make the material larger.` | a part leaves the sheet |
| `A component has a hole or notch narrower than the kerf: the torch cannot cut it to size. Make it wider or the kerf smaller.` | a point of a path comes nearer than half the kerf to an edge of its part (its lines and arcs measured exactly) |
| `A component's body is gone: …`, `A component's outline cannot be worked out: …`, `A component has no outline to cut.` | a part that is not worked out |
| `A component has a kerf bend's slits, which a plasma torch cannot cut: …` | a Flat Pattern part with a kerf bend |
| `A component has a Tear bend relief's slits, which a plasma torch cannot cut: …` | a Flat Pattern part with a Tear bend relief |
| `The cut sheet has no component to cut: …` | no part |
| the settings' refusals | settings out of range |

The `drawing` query takes `cutting_paths` (false): a cut sheet's answer then has `cutting_paths` (the query's answer without the paths) and, with `geometry`, a group of class `cut-path` (id `cut-paths`) over the parts: each move across from the work zero, between loops and back as a `hidden` line, each lead-in and loop `thin`, each pierce point a circle of 0.6 mm with its place in the order beside it.

The answer is the query's without the paths, with `path` and `lines`.

```json
[{"query": "cut_sheet_cutting", "drawing": "CutSheet1", "geometry": false},
 {"cmd": "edit_cut_sheet", "drawing": "CutSheet1", "cutting": {"feed": 3000}},
 {"cmd": "post_cut_sheet", "drawing": "CutSheet1", "path": "sheet.nc"}]
```

## Also described in

- [Tears on the cut sheet and in Flat Pattern views](../topics/tears-on-the-cut-sheet-and-in-flat-pattern-views.md)
