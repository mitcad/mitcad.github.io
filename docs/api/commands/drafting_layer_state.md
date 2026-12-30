# `drafting_layer_state`

Saved layer states of a drawing's 2D drafting, one undo step each, kept in DXF's own form (the layer table's ACAD_LAYERSTATES dictionary). save: every layer's on, frozen, locked, plot, color, line type, line weight, transparency and plot style, the current layer, and with view that viewport's frozen layers as VP Freeze, under a new name with a description. restore: the properties the state was saved with, or those of properties, on each of its layers the drawing has, its current layer when there, with turn_off_others the layers not in it turned off, with view its VP Freeze given to that viewport (one change drafting_layer_previous gives back). rename (new_name), describe (description), delete. import (path, base, names) reads another drawing file and is refused through MCP. Names are matched without case. drafting_layers lists the states.

A command of [2D drafting › Layer delete, merge and states › `drafting_layer_state`](../topics/2d-drafting.md#drafting_layer_state). Run as `{"cmd": "drafting_layer_state", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `operation` | one of `save`, `restore`, `rename`, `delete`, `describe`, `import` |  |  | yes |  |
| `base` | string |  |  | no | import: the design's folder a relative path is against |
| `description` | string |  |  | no | save and describe: the state's description |
| `name` | string |  |  | no | The state, by name (any case) |
| `names` | array of string |  |  | no | import: the file's states, by name; left out, all |
| `new_name` | string |  |  | no | rename: the new name |
| `path` | string |  |  | no | import: a .dxf or .dwg drawing file (refused through MCP) |
| `properties` | array of one of `on`, `frozen`, `locked`, `plot`, `vp_freeze`, `color`, `linetype`, `lineweight`, `transparency`, `plot_style` |  |  | no | restore: the properties set; left out, those the state was saved with |
| `turn_off_others` | boolean |  |  | no | restore: turn off the layers the state does not have |
| `view` | integer |  |  | no | A model space viewport's view id: save keeps its frozen layers as VP Freeze, restore gives them to it |

## Example

```json
{
  "cmd": "drafting_layer_state",
  "description": "Walls and doors only",
  "drawing": "D1",
  "name": "Plan",
  "operation": "save"
}
```

```json
{
  "cmd": "drafting_layer_state",
  "drawing": "D1",
  "name": "Plan",
  "operation": "restore",
  "properties": [
    "on",
    "frozen",
    "color"
  ]
}
```

## Result

drawing and, by operation, state, layers, turned_off, message.

## Refusals and errors

- `save`: every layer's on, frozen, locked, plot, color, line type, line weight, transparency and plot style, and the current layer, as the state `name` (refused when the drawing has a state of that name in any case, or for a name empty, with a space at either end, starting with `*` or longer than 255 letters) with `description`; with `view` (a model space viewport's view id) the layers frozen there as its **VP Freeze**.
- Saved layer states of a drawing's 2D drafting, one undo step each, kept in DXF's own form (the layer table's ACAD_LAYERSTATES dictionary). save: every layer's on, frozen, locked, plot, color, line type, line weight, transparency and plot style, the current layer, and with view that viewport's frozen layers as VP Freeze, under a new name with a description. restore: the properties the state was saved with, or those of properties, on each of its layers the drawing has, its current layer when there, with turn_off_others the layers not in it turned off, with view its VP Freeze given to that viewport (one change drafting_layer_previous gives back). rename (new_name), describe (description), delete. import (path, base, names) reads another drawing file and is refused through MCP.

## In the reference

```json
{"cmd": "drafting_layer_state", "drawing": "D1", "operation": "restore",
 "name": "Plan", "properties": ["on", "frozen", "color"], "view": 1}
```

A drawing's saved layer states, by `operation`:

- `save`: every layer's on, frozen, locked, plot, color, line type, line weight, transparency and plot style, and the current layer, as the state `name` (refused when the drawing has a state of that name in any case, or for a name empty, with a space at either end, starting with `*` or longer than 255 letters) with `description`; with `view` (a model space viewport's view id) the layers frozen there as its **VP Freeze**. MitCad has no "frozen in new viewports" setting: a state's VP Freeze is the viewport's it was saved in.
- `restore`: on each of the state's layers the drawing has, the `properties` given (`on`, `frozen`, `locked`, `plot`, `vp_freeze`, `color`, `linetype`, `lineweight`, `transparency`, `plot_style`), or those it was saved with; the state's current layer made current when the drawing has it and it is not frozen; the current layer never frozen. `turn_off_others`: the layers the state does not have turned off, else left as they are. With `view`, its VP Freeze frozen and thawed in that viewport. One change `drafting_layer_previous` gives back. Answer: `state`, `layers` (how many it set), `turned_off`, `message`.
- `rename` (`new_name`), `describe` (`description`), `delete`.
- `import`: the states of another drawing file (`path`, `.dxf` or `.dwg`, relative to `base`, the design's folder), `names` of them or all: each layer matched by name (those this drawing lacks left out), its line type by name; a state of a name the drawing has replaces it. Answer: `states`, `replaced`, `layers_left_out`, `message`. File IO: the app gives it, an external client (MCP) cannot.

The states are kept in DXF's own form, as a file has them: the LAYER table's extension dictionary holds `ACAD_LAYERSTATES`, a dictionary of one `XRECORD` per state (the properties' mask in 91: 1 on, 2 frozen, 4 locked, 8 plot, 16 VP Freeze, 32 color, 64 line type, 128 line weight, 256 plot style, 1024 transparency; the description in 301, the current layer in 302, then per layer its handle in 330, flags in 90, color index in 62 and a true color in 92, line weight in 370, line type in 331, plot style in 1 or 390, transparency in 440). A file's own states are read so and written back as they were; a state saved or changed in MitCad is written in the same form. The same holds for a `.dwg` file: the LAYER table's control object keeps its extension dictionary when the DWG writer writes it and the DWG reader reads it, so a `.dwg` file's own states are the opened drawing's (`drafting_import_dwg`) and import from it, and a drawing's states are saved in the `.dwg` it is written to. Undo labels `Save layer state Plan of Drawing1`, `Restore layer state …`, `Rename …`, `Describe …`, `Delete …`, `Import layer states into Drawing1`.
