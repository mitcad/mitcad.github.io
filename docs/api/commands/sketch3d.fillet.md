# `sketch3d.fillet`

Rounds corners between lines.

A command of [3D sketches: `spatial_sketch` and `sketch3d` › Fillet of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#fillet-of-3d-sketches). Run as `{"cmd": "sketch3d.fillet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `radius` | number or string | mm or rad |  | yes | The radius: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `a` | string |  |  | no | A line of the corner (c<n>) |
| `b` | string |  |  | no | The other line |
| `points` | array of string |  |  | no | Corners: points where two ordinary lines end |

## Example

```json
{
  "cmd": "sketch3d.fillet",
  "points": [
    "p2"
  ],
  "radius": 5,
  "sketch": "F1"
}
```

## Result

one undo step `Fillet in 3DSketch1` for all the corners; `made` the arcs, `fillets` [{`corner`, `lines` [first, second], `arc`, `center`, `tangent_points` [on the first line, on the second], `corner_lines` (the two construction lines to the corner), `full_lines` (construction lines that took the lines' segment relations)}], `dimension` (the radius dimension), and the edit's `entities`, `points`, `curves`, `constraints`, `dimensions`, `parameters` and `status`

## In the reference

`sketch3d.fillet` rounds the corner between two lines of a 3D sketch that share an end with a tangent arc of a radius, the bend of a tube route:

The application's Fillet in a 3D sketch (app/COMMANDS.md "3D sketch Fillet") sends one `sketch3d.fillet` with `points` or `a` and `b` per corner picked.

## Also described in

- [3D sketches: `spatial_sketch` and `sketch3d` › Fillet of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#fillet-of-3d-sketches)
