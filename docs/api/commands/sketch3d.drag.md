# `sketch3d.drag`

Pulls points and spline end tangents toward targets as far as the relations allow.

A command of [3D sketch commands › Editing 3D sketches](../topics/3d-sketch-commands.md#editing-3d-sketches). Run as `{"cmd": "sketch3d.drag", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `points` | array of object |  |  | no | Points and their targets |
| `preview` | boolean |  | `false` | no | Only say where they would go |
| `tangents` | array of object |  |  | no | End tangents and their targets |

## Example

```json
{
  "cmd": "sketch3d.drag",
  "points": [
    {
      "point": "p2",
      "to": [
        12,
        0,
        3
      ]
    }
  ],
  "sketch": "F1"
}
```

## Result

pulls the points and the end tangents toward the targets as far as the relations allow (soft goals: no relation is stored; a tangent reached is kept with the spline as its `tangents`), one undo step `Drag in 3DSketch1`; `preview`: only `points` (every point where it would go), `curves` (each curve's `geometry` as the query gives it, where the drag would take it) and `status`, nothing changes and no step is left

## Refusals and errors

- `points` [{`point`, `to` [x, y, z]}], `tangents` [{`curve` (an open fit-point spline), `end` (`start` or `end`), `to` [x, y, z]: the wanted end tangent C'(t), the spline's parameter running from 0 to 1}] (a tangent handle's drag, at an end that is free or held by a tangency; a natural end is refused), at least one of the two; `preview` (default false; the command's own field, also inside a script step)

## Also described in

- [Scripts](../topics/scripts.md)
- [3D sketch commands › Editing 3D sketches › Editing in the application](../topics/3d-sketch-commands.md#editing-in-the-application)
- [Moving and copying 3D sketch geometry](../topics/moving-and-copying-3d-sketch-geometry.md)
