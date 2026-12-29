# `nest_cut_sheet`

Nests the parts of a cut sheet by their outlines, the largest first: parts lie in the holes of others where they fit, one with a grain turns only along the sheet's, and the spacing is what is left between two cuts. Parts that do not fit go on to further cut sheets of the same size, one undo step; a part larger than the sheet refuses it.

A command of [Commands › nest_cut_sheet](../topics/commands.md#nest_cut_sheet). Run as `{"cmd": "nest_cut_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The cut sheet: its id (D1) or name |
| `edge` | number or string | mm |  | no | The room from the sheet's edges when it is not gap; mm or an expression |
| `gap` | number or string | mm |  | no | The room between two cuts and from the edges; as nested last when left out, else 5 mm; mm or an expression |
| `sheets` | integer |  |  | no | The most sheets the parts may take (an offcut not counted); as many as needed when left out |

## Example

```json
{
  "cmd": "nest_cut_sheet",
  "drawing": "D1",
  "gap": 5
}
```

## Result

drawing, sheets (each with its drawing, name, how many parts it has and how much of it they cover), warnings.

## Refusals and errors

- None is left past the edge: a part larger than an empty sheet refuses the nesting (`A component is larger than the sheet, with its grain and the room from the edges: make the sheet larger.`), and so do parts that need more than `sheets` (`The components need more sheets than there are: allow more sheets or make them larger.`).
- Parts that do not fit go on to further cut sheets of the same size, one undo step; a part larger than the sheet refuses it.

## In the reference

```json
{"cmd": "nest_cut_sheet","drawing":"CutSheet1","gap":5}
```

Nests every part of the cut sheet `drawing` with [Nest Parts](../topics/nest-parts.md#a-nests-layout)' engine (`add_cut_sheet` with `"nest": true` does the same): the parts largest first, by their true outlines, each on the first sheet where it fits at its lowest, then leftmost place, also inside the holes of others.

| Field |  |
|---|---|
| `drawing` | the cut sheet |
| `gap` | the room between the parts, mm or an expression, not negative; left out as it was nested last, 5 mm the first time |
| `edge` | the room from the sheet's edges; left out the same as a `gap` given, else as it was nested last |
| `sheets` | the most sheets there are, at least 1; left out: as many as needed. An offcut is not counted |

What is packed is the path of each part's cut ([its kerf](../topics/cut-sheets.md#kerf-compensation-on-cut-sheets)), so `gap` and `edge` are the material left between two cuts and beside the sheet's edges: parts `gap` 5 cut with a kerf of 1.5 lie 6.5 mm apart, and a wide kerf never cuts into the neighbor.

A part with a grain (its own `grain`, else a BUILD panel's) turns only so that it runs along the sheet's `grain`; the others take any quarter turn. A cut sheet with an `offcut` fills it first; its further sheets are whole ones of `width` × `height`.

**Further sheets.** Parts that do not fit on the sheet go on to further cut sheets of the same size, kerf and settings, made in the same undo step beside it (`CutSheet2`, `CutSheet3`, …, or the sheet's own name with a number); each part keeps its id. None is left past the edge: a part larger than an empty sheet refuses the nesting (`A component is larger than the sheet, with its grain and the room from the edges: make the sheet larger.`), and so do parts that need more than `sheets` (`The components need more sheets than there are: allow more sheets or make them larger.`). A part whose outline cannot be worked out keeps its place. In the application's job a nesting that takes long shows how far it has come, and Cancel leaves the design as it was.

The answer: `drawing`, `sheets` (this one first, then the further ones, each `{"drawing", "name", "parts", "used"}`: how many parts it has and how much of it they cover, 0 to 1) and all their `warnings`. One undo step, "Nest the components of CutSheet1". What the layout was nested with is kept, and `cut_sheet` says when it is [out of date](../topics/cut-sheets.md#a-cut-sheets-lengths). A layout saved in a design stays as it is until it is nested again.

## Also described in

- [Cut sheets](../topics/cut-sheets.md)
- [Cut sheets › Cut sheet parts](../topics/cut-sheets.md#cut-sheet-parts)
- [Cut sheets › A cut sheet's lengths](../topics/cut-sheets.md#a-cut-sheets-lengths)
- [Nest Parts › A nest's layout](../topics/nest-parts.md#a-nests-layout)
