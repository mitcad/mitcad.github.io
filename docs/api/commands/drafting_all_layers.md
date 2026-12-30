# `drafting_all_layers`

Thaws, turns on or unlocks every layer of a drawing's 2D drafting (Thaw All Layers, Turn All Layers On, Unlock All Layers) in one undo step, one change drafting_layer_previous gives back.

A command of [2D drafting › Layer delete, merge and states › `drafting_all_layers`](../topics/2d-drafting.md#drafting_all_layers). Run as `{"cmd": "drafting_all_layers", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `operation` | one of `thaw`, `on`, `unlock` |  |  | yes |  |

## Example

```json
{
  "cmd": "drafting_all_layers",
  "drawing": "D1",
  "operation": "thaw"
}
```

## Result

drawing, layers (the handles changed).

## In the reference

```json
{"cmd": "drafting_all_layers", "drawing": "D1", "operation": "thaw"}
```

Thaws (`thaw`), turns on (`on`) or unlocks (`unlock`) every layer: one change `drafting_layer_previous` gives back (none when every layer is so already). Answer: `drawing`, `layers` (the handles changed). Undo labels `Thaw all layers of Drawing1`, `Turn all layers on of Drawing1`, `Unlock all layers of Drawing1`.

**Thaw All Layers** (`laythw`) and **Turn All Layers On** (`layon`) run as they start. Of the selected entities' layers: **Layer Off** (`layoff`), **Layer Freeze** (`layfrz`; in a model space viewport frozen in that viewport only), **Layer Lock** (`laylck`), **Layer Unlock** (`layulk`, an entity of a locked layer picked), **Layer Delete** (`laydel`, erasing their entities after Yes), **Layer Merge** (`laymrg`, into the layer of an entity picked, after Yes) and **Change to Current Layer** (`laycur`). Each change of the layers' states is one change Layer Previous gives back. A state saved through the command line in a model space viewport keeps that viewport's frozen layers, and one restored there gives them back to it; the response's `viewport_layers` (`freeze`, `thaw`) says what a command froze and thawed in its viewport.
