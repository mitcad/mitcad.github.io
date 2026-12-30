# `drafting_edit_layer`

Changes a layer of a drawing's 2D drafting in one undo step: the fields given, checked all first. Layer 0 keeps its name; the current layer is not frozen and a frozen layer is not made current. A change of its state (not of its name or description) can be taken back with drafting_layer_previous.

A command of [2D drafting › Layers, line types and the Properties palette › `drafting_edit_layer`](../topics/2d-drafting.md#drafting_edit_layer). Run as `{"cmd": "drafting_edit_layer", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `layer` | string |  |  | yes | A layer, by name (any case) or handle |
| `color` | integer or string |  |  | no | A color: 1 to 255 (the standard index colors), "#rrggbb" (a true color); for an entity also 256 (by layer) or 0 (by block) |
| `current` | boolean |  |  | no | Make it the current layer |
| `description` | string |  |  | no |  |
| `frozen` | boolean |  |  | no | Its entities neither drawn nor regenerated |
| `linetype` | string |  |  | no | A line type the drawing has loaded, by name or handle |
| `lineweight` | integer |  |  | no | A line weight in hundredths of a millimeter, one of 0, 5, 9, 13, 15, 18, 20, 25, 30, 35, 40, 50, 53, 60, 70, 80, 90, 100, 106, 120, 140, 158, 200, 211; -3 the default; for an entity also -1 (by layer) or -2 (by block) |
| `locked` | boolean |  |  | no | Its entities drawn faded, snapped to, not edited |
| `name` | string |  |  | no | A new name |
| `on` | boolean |  |  | no | Its entities drawn |
| `plot` | boolean |  |  | no | Its entities plotted |
| `plot_style` | string |  |  | no | Its named plot style, by name, in a drawing of named plot styles (a name the drawing lacks is added); empty for none |
| `transparency` | integer |  |  | no | Its transparency in percent |

## Example

```json
{
  "cmd": "drafting_edit_layer",
  "color": 1,
  "drawing": "D1",
  "layer": "Walls",
  "linetype": "DASHED",
  "lineweight": 35
}
```

## Result

drawing, layer.

## In the reference

```json
{"cmd": "drafting_edit_layer", "drawing": "D1", "layer": "Walls", "color": 1,
 "linetype": "DASHED", "lineweight": 35, "on": true, "frozen": false,
 "locked": false, "plot": true, "description": "Outer walls", "current": false}
```

- `layer` by name or handle; every other field optional, checked all before any is set: `name` (layer `0` keeps its), `color` (1 to 255 or `"#rrggbb"`), `linetype` (a loaded one by name or handle), `lineweight` (a standard weight or -3, the default), `on`, `frozen`, `locked`, `plot`, `description`, `current`.
- One undo step, `Edit layer Walls of Drawing1`. Answer: `drawing`, `layer`.
