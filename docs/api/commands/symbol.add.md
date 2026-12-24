# `symbol.add`

Export as Symbol: saves 2D geometry of a sketch (sketch and items) or of a drawing (drawing, sheet and handles) in a symbol library, where it is found by its name, group and search words and placed again with symbol.place. What was drawn stays as it is. One undo step for This Design; My Library is outside the design's undo.

A command of [The Symbol Library](../topics/the-symbol-library.md). Run as `{"cmd": "symbol.add", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The symbol's name, unique in its library (any case) |
| `base` | array of number |  |  | no | The base point, in the selection's coordinates; its middle when left out |
| `drawing` | string |  |  | no | A drawing, by id (D1) or name |
| `group` | string |  |  | no | Its group; / makes a subgroup. Left out, a replaced symbol keeps its own |
| `handles` | array of string |  |  | no | The drawing's entities |
| `items` | array of string |  |  | no | The sketch's points, curves and texts (p3, c4, t5) |
| `library` | one of `design`, `my` |  |  | no | This Design's library (design) or My Library (my) |
| `replace` | boolean |  |  | no | Replaces the library's symbol of that name, refused else; symbols placed before do not change |
| `sheet` | integer |  |  | no | A sheet of the drawing (from 0): its paper space; left out, the model space |
| `size` | one of `true`, `paper` |  |  | no | true (the default, or the replaced symbol's own): drawn at its real size; paper: the same size on paper at every scale |
| `sketch` | string |  |  | no | A 2D sketch's feature id (F1) |
| `words` | string |  |  | no | Search words besides the name. Left out, a replaced symbol keeps its own |

## Example

```json
{
  "base": [
    0,
    0
  ],
  "cmd": "symbol.add",
  "drawing": "D1",
  "group": "Hydraulic",
  "handles": [
    "2A",
    "2B"
  ],
  "name": "Pump",
  "size": "paper"
}
```

## Result

library, id, version, name, group, words, size, base, replaced, left_out.

Does: Export as Symbol: saves the selection; what was drawn stays. A name the library has is refused unless `replace` is true; the replaced symbol keeps its `group`, `words` and `size` where they are left out. One block reference or instance alone gives its block

## Refusals and errors

- A name the library has is refused unless `replace` is true; the replaced symbol keeps its `group`, `words` and `size` where they are left out.

## In the reference

```json
{"cmd": "symbol.add", "name": "Pump", "group": "Hydraulic", "size": "paper",
 "drawing": "D1", "handles": ["2A", "2B"], "base": [0, 0]}
{"cmd": "symbol.place", "symbol": "mitcad:Lamp", "drawing": "D1",
 "at": [50, 40], "values": {"TAG": "H1"}}
{"cmd": "symbol.place", "symbol": "Pump", "sketch": "F1", "at": [20, 0]}
{"cmd": "symbol.update", "drawing": "D1", "handle": "2C"}
```

Results: `symbol.add` gives `library`, `id`, `version`, `name`, `group`, `words`, `size`, `base`, `replaced` and `left_out`; `symbol.place` in a drawing `drawing`, `handle`, `block`, `view_scale` (the scale of the view beside it on a sheet, at which a True Size symbol is drawn) and `symbol`, in a sketch the sketch edit's with `block`, `instance`, `left_out` and `symbol`; `symbol.update` `updated` (false when it was up to date) and `symbol`, in a sketch also `lost` (constraints and dimensions on geometry the new form no longer has) and `left_out`; `symbol.edit` `symbols`; `symbol.delete` `deleted`; `symbol.copy` and `symbol.import` `added`, `replaced` and `skipped`; `symbol.export` `exported` and `path`.

## Also described in

- [The Symbol Library](../topics/the-symbol-library.md)
