# `symbol.update`

Update from Library: brings a placed symbol up to the form its library has now, for every reference of its block in the drawing, or every instance in the design's sketches. Placed symbols never change without it. One undo step.

A command of [The Symbol Library](../topics/the-symbol-library.md). Run as `{"cmd": "symbol.update", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | no | A drawing, by id (D1) or name |
| `handle` | string |  |  | no | An entity's handle, hexadecimal |
| `instance` | string |  |  | no | The sketch's block instance (k3) |
| `sheet` | integer |  |  | no | A sheet of the drawing (from 0): its paper space; left out, the model space |
| `sketch` | string |  |  | no | A 2D sketch's feature id (F1) |

## Example

```json
{
  "cmd": "symbol.update",
  "drawing": "D1",
  "handle": "2C"
}
```

## Result

updated (false when it was up to date), symbol; in a sketch also lost (constraints and dimensions on geometry that is gone) and left_out.

Does: Update from Library: every reference of the block in the drawing, or every instance in the design's sketches

## In the reference

**Placed symbols never change by themselves.** A library's symbol replaced, renamed or deleted leaves every drawing and sketch as it is; `symbol.update` brings the placed ones up to the library's present form on request.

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
