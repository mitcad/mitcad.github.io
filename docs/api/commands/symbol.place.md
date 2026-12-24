# `symbol.place`

Places a symbol of a library with its base point at a point of a sketch or of a drawing. In a drawing it is a block reference, with a view of a sheet beside it at that view's scale unless the symbol has its size on paper; in a sketch an instance of a sketch block, without the texts, hatches and attributes a sketch block cannot hold (left_out). One undo step. Result in a drawing: drawing, handle, block, view_scale, symbol; in a sketch: the sketch edit's with block, instance, left_out, symbol.

A command of [The Symbol Library](../topics/the-symbol-library.md). Run as `{"cmd": "symbol.place", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number |  |  | yes |  |
| `symbol` | string |  |  | yes | library:name or library:id (mitcad:Lamp), or a name alone, looked up in This Design, My Library and MitCad in that order |
| `angle` | number | rad |  | no | Radians, counter-clockwise |
| `drawing` | string |  |  | no | A drawing, by id (D1) or name |
| `sheet` | integer |  |  | no | A sheet of the drawing (from 0): its paper space; left out, the model space |
| `sketch` | string |  |  | no | A 2D sketch's feature id (F1) |
| `values` | object |  |  | no | Attribute values by tag, in a drawing; those left out take their defaults |

## Example

```json
{
  "at": [
    50,
    40
  ],
  "cmd": "symbol.place",
  "drawing": "D1",
  "symbol": "mitcad:Lamp",
  "values": {
    "TAG": "H1"
  }
}
```

## Result

Does: Places it by its base point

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
