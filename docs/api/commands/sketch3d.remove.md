# `sketch3d.remove`

Removes relations, dimensions, curves and points.

A command of [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md). Run as `{"cmd": "sketch3d.remove", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `items` | array of string |  |  | yes | p<n>, c<n>, k<n> |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `dependents` | boolean |  | `false` | no | Also what uses a listed point |

## Example

```json
{
  "cmd": "sketch3d.remove",
  "items": [
    "c3"
  ],
  "sketch": "F1"
}
```

## Result

relations and dimensions, then curves (with their own relations; their points stay where another curve or relation uses them), then points; a point that a curve or relation not listed uses is refused naming them, unless `dependents`; a relation that only lists a point in a plane (`on_sketch_plane`, `on_plane`, a plane-bound shape's) is no use of it: the point leaves its list and the others stay

## Refusals and errors

- relations and dimensions, then curves (with their own relations; their points stay where another curve or relation uses them), then points; a point that a curve or relation not listed uses is refused naming them, unless `dependents`; a relation that only lists a point in a plane (`on_sketch_plane`, `on_plane`, a plane-bound shape's) is no use of it: the point leaves its list and the others stay

## In the reference

**Editing** in the application (app/COMMANDS.md "3D sketch editing") sends these commands as an API client would: a relation or a dimension added from the selection (`sketch3d.add_constraint`, `sketch3d.add_dimension` without `value`: at what it measures; several alignments merged into one step), `sketch3d.set_dimension` and `sketch3d.set_driven` from the list, `sketch3d.remove` of a relation, a dimension or the selection (`dependents` once the user takes them), `sketch3d.fix`, `sketch3d.detach`, `sketch3d.attach` and `sketch3d.replace_reference` with a source picked in the view, and `sketch3d.drag` with `preview` while a point, a curve (its points by one offset) or a tangent handle is dragged, without it on release.

## Also described in

- [Mirror and patterns in a 3D sketch](../topics/mirror-and-patterns-in-a-3d-sketch.md)
- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
- [3D sketches: `spatial_sketch` and `sketch3d` › Plane-bound shapes of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#plane-bound-shapes-of-3d-sketches)
- [Copy and paste of 3D sketch geometry](../topics/copy-and-paste-of-3d-sketch-geometry.md)
