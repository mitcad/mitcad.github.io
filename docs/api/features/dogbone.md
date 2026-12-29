# `dogbone`

Relief cuts at a body's inside corners, so that a router bit of the tool's diameter clears the sharp corner a square part fits into.

A feature definition of type `dogbone` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Dogbone: `dogbone`](../topics/dogbone-dogbone.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `edges` |  |  |  |  | inside corner edges, taken whatever their direction. |
| `faces` |  |  |  |  | of each face, its edges that are straight inside corners parallel to the tool axis (a pocket's wall: its two corners); of a planar face across the axis (a pocket's floor, a top face), every such edge… |
| `diameter` | value | mm | `6.35 mm` | no | (> 0, default 6.35 mm) and `extra` (>= 0, default 0.1 mm): value slots `diameter` and `extra`; without them the defaults. |
| `dogbone_type` |  |  |  | no | `diagonal` (the default) puts the cylinder's centre on the corner's bisector, `diameter / 2 - extra` from the corner; `along_side` (a T-bone) keeps it `diameter / 2` off one face of the corner and… |
| `axis` |  |  |  | no | the router bit's axis in the component's coordinates (any length, not zero), `[0, 0, 1]` by default; it chooses the corners of `faces` and of the body. |
| `cutter` |  |  |  |  | the tool the diameter was taken from, for the panel only ([a feature's cutter](../topics/cnc-library-items-and-their-places.md#a-features-cutter)). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "axis": [
      0,
      0,
      1
    ],
    "body": "F1.b0",
    "diameter": "6.35 mm",
    "dogbone_type": "along_side",
    "edges": [
      "E{F2:side0|F2:side1}"
    ],
    "extra": "0.1 mm",
    "faces": [
      "F2:bottom"
    ],
    "type": "dogbone"
  }
}
```

## In the reference

```json
{"type": "dogbone", "body": "F1.b0", "edges": ["E{F2:side0|F2:side1}"],
 "faces": ["F2:bottom"], "diameter": "6.35 mm", "extra": "0.1 mm",
 "dogbone_type": "along_side", "axis": [0, 0, 1]}
```

Relief cuts at a body's inside corners, so that a router bit of the tool's diameter clears the sharp corner a square part fits into. For each inside (concave) corner edge it takes, a cylinder of the tool's diameter runs along the whole edge, parallel to it, placed so that its circle passes `extra` beyond the sharp corner, and is cut from the body; the body keeps its id, and its faces keep their names.

- `edges`: inside corner edges, taken whatever their direction. Each must be straight and an inside corner: an edge that is not fails the feature with the reason (`edge E{F1:side0|F1:side1} is not an inside (concave) corner`, `edge E{F4:side0|F4:top} is not straight`).
- `faces`: of each face, its edges that are straight inside corners parallel to the tool axis (a pocket's wall: its two corners); of a planar face across the axis (a pocket's floor, a top face), every such edge of the body that ends on the face.
- Neither `edges` nor `faces`: every straight inside corner edge of the body parallel to the tool axis. Picks that give no corner fail (`the body has no inside corner along the tool axis`).
- `diameter` (> 0, default 6.35 mm) and `extra` (>= 0, default 0.1 mm): value slots `diameter` and `extra`; without them the defaults.
- `dogbone_type`: `diagonal` (the default) puts the cylinder's centre on the corner's bisector, `diameter / 2 - extra` from the corner; `along_side` (a T-bone) keeps it `diameter / 2` off one face of the corner and moves it `extra` beyond the corner along that face, so that it notches only the other face: the picked face (in `faces`) the edge came from, otherwise the longer of the corner's two faces (the one that reaches farther from the edge).
- `axis`: the router bit's axis in the component's coordinates (any length, not zero), `[0, 0, 1]` by default; it chooses the corners of `faces` and of the body.
- `cutter`: the tool the diameter was taken from, for the panel only ([a feature's cutter](../topics/cnc-library-items-and-their-places.md#a-features-cutter)).

The reliefs' faces are named `<feature>:dogbone(<edge>)` along each cylinder and `dogbone_start(<edge>)`, `dogbone_end(<edge>)` at its ends, `<edge>` the corner's edge name. The preview's tool is the cylinders; the timeline shows the picked edges and faces ([Feature inputs](../topics/feature-inputs.md)). A mesh body is refused as in the other surface operations.
