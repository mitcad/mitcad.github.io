# `convert_drawing_view`

Converts a view with everything on it kept (dimensions, notes, breaks, the views from it), one undo step. to base: a projected view becomes a base view that looks, draws and stands as before, so that deleting its old parent leaves it. to projected: a base view becomes a projected view of parent and moves onto its line (drawn as before, its own breaks kept); refused unless a view projected from parent to one side would look the same way and show the same, and when parent comes from the view itself.

A command of [Converting views](../topics/converting-views.md). Run as `{"cmd": "convert_drawing_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `to` | one of `base`, `projected` |  |  | yes | What it becomes: base (of a projected view) or projected (of a base view) |
| `view` | integer |  |  | yes | The view by its id in the drawing (the drawing query lists them) |
| `parent` | integer |  |  | no | to projected: the view on the same sheet it is to come from |

## Example

```json
{
  "cmd": "convert_drawing_view",
  "drawing": "D1",
  "to": "base",
  "view": 2
}
```

```json
{
  "cmd": "convert_drawing_view",
  "drawing": "D1",
  "parent": 1,
  "to": "projected",
  "view": 3
}
```

## Result

drawing, view, type; to projected also parent, side.

`drawing`, `view`, `type`; to projected also `parent` and `side`

## Refusals and errors

- Converts a view with everything on it kept (dimensions, notes, breaks, the views from it), one undo step. to base: a projected view becomes a base view that looks, draws and stands as before, so that deleting its old parent leaves it. to projected: a base view becomes a projected view of parent and moves onto its line (drawn as before, its own breaks kept); refused unless a view projected from parent to one side would look the same way and show the same, and when parent comes from the view itself.

## In the reference

A projected view may be made a base view of its own, and a base view a projected view of another view, with everything on it kept:

```json
{"cmd": "convert_drawing_view", "drawing": "D1", "view": 2, "to": "base"}
→ {"drawing": "D1", "view": 2, "type": "base"}
{"cmd": "convert_drawing_view", "drawing": "D1", "view": 3, "to": "projected", "parent": 1}
→ {"drawing": "D1", "view": 3, "type": "projected", "parent": 1, "side": "right"}
```

One undo step: `Convert view 2 of Drawing1 to a base view`, `Convert view 3 of Drawing1 to a projected view`. The view keeps its id, what it draws, its label, annotations, sketches, local sections, line styles, center marks and settings, and the views projected, sectioned or detailed from it.

## Also described in

- [Converting views](../topics/converting-views.md)
