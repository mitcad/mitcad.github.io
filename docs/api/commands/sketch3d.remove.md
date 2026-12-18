# `sketch3d.remove`

Removes relations, dimensions, curves and points.

A command of [3D sketch commands › Editing 3D sketches](../topics/3d-sketch-commands.md#editing-3d-sketches). Run as `{"cmd": "sketch3d.remove", …}`.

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

relations and dimensions, then curves (with their own relations; their points stay where another curve or relation uses them), then points; a point that a curve or relation not listed uses is refused naming them, unless `dependents`; a relation that only lists a point in a plane (`on_sketch_plane`, `on_plane`, a plane-bound shape's) is no use of it: the point leaves its list and the others stay. A text goes by its id (its frame stays); a pattern's `k<n>` removes the pattern and leaves its copies, unbound; deleting a pattern's original deletes its copies ([Mirrors and patterns](../topics/3d-sketch-commands.md#mirrors-and-patterns-in-a-3d-sketch)); deleting a curve a later feature's path lists is refused (`Pipe1 would no longer work: ...`); `Delete`

## Refusals and errors

- relations and dimensions, then curves (with their own relations; their points stay where another curve or relation uses them), then points; a point that a curve or relation not listed uses is refused naming them, unless `dependents`; a relation that only lists a point in a plane (`on_sketch_plane`, `on_plane`, a plane-bound shape's) is no use of it: the point leaves its list and the others stay.
- A text goes by its id (its frame stays); a pattern's `k<n>` removes the pattern and leaves its copies, unbound; deleting a pattern's original deletes its copies ([Mirrors and patterns](../topics/3d-sketch-commands.md#mirrors-and-patterns-in-a-3d-sketch)); deleting a curve a later feature's path lists is refused (`Pipe1 would no longer work: ...`); `Delete`

## In the reference

Cut is a copy (`sketch_fragment`) and then `sketch3d.remove` of the same items ([Copy and paste of 3D sketch geometry](../topics/3d-sketch-commands.md#copy-and-paste-of-3d-sketch-geometry)).

## Also described in

- [3D sketch commands › Drawing in a 3D sketch › Shapes on a frame plane](../topics/3d-sketch-commands.md#shapes-on-a-frame-plane)
- [3D sketch commands › Editing 3D sketches](../topics/3d-sketch-commands.md#editing-3d-sketches)
- [3D sketch commands › Editing 3D sketches › Editing in the application](../topics/3d-sketch-commands.md#editing-in-the-application)
- [3D sketch commands › Mirrors and patterns in a 3D sketch](../topics/3d-sketch-commands.md#mirrors-and-patterns-in-a-3d-sketch)
- [3D sketch commands › Copy and paste of 3D sketch geometry](../topics/3d-sketch-commands.md#copy-and-paste-of-3d-sketch-geometry)
