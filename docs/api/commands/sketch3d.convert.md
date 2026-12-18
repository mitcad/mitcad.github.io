# `sketch3d.convert`

Turns a planar sketch into a 3D sketch in place.

A command of [3D sketches: `spatial_sketch` and `sketch3d` › Turning a planar sketch into a 3D sketch](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#turning-a-planar-sketch-into-a-3d-sketch). Run as `{"cmd": "sketch3d.convert", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The planar sketch |

## Example

```json
{
  "cmd": "sketch3d.convert",
  "sketch": "F1"
}
```

## Result

the same feature as a 3D sketch with its ids kept: `kept`, `in_plane`, `coincident`, `fixes`, `on_sketch_plane`, `attachments`, `references`, `dropped`, `rewritten`, `midpoints` (when a dimension measured from a midpoint) and `status` (below); refused as a whole, naming the features in the way

## Refusals and errors

- the same feature as a 3D sketch with its ids kept: `kept`, `in_plane`, `coincident`, `fixes`, `on_sketch_plane`, `attachments`, `references`, `dropped`, `rewritten`, `midpoints` (when a dimension measured from a midpoint) and `status` (below); refused as a whole, naming the features in the way

## In the reference

```json
{"cmd": "sketch3d.convert", "sketch": "F1"}
```

→ `{"uid": "F1", "name": "Sketch1", "type": "spatial_sketch", "kept": {"points": ["p5", "p6", "p7", "p8"], "curves": ["c1", "c2", "c3", "c4"], "texts": [], "constraints": ["k1", "k2", "k3", "k4"], "dimensions": ["k5", "k6"]}, "in_plane": ["k1", "k2", "k3", "k4", "k5", "k6"], "coincident": [], "fixes": ["k7"], "on_sketch_plane": {"relation": "k8", "points": ["p5", "p6", "p7", "p8"]}, "attachments": [], "references": [], "dropped": [], "rewritten": [], "status": {"dof": 0, "fully_constrained": true, ...}}`

The app's Sketch Palette has a `3D Sketch` box for the open sketch, and the Browser's and timeline's menus of a planar sketch `Convert to 3D Sketch`; an agent's `sketch3d.convert` of the sketch it has open switches the editor the same way.

## Also described in

- [Convert to 3D Sketch with dimensions from a midpoint](../topics/convert-to-3d-sketch-with-dimensions-from-a-midpoint.md)
- [Symmetry about a center: imports, drags and 3D sketches](../topics/symmetry-about-a-center-imports-drags-and-3d-sketches.md)
- [A 3D Equation Curve through a Move or a projection, and a Pipe wider than its near pass](../topics/a-3d-equation-curve-through-a-move-or-a-projection-and-a-pipe-wider-than-its-near-pass.md)
- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
- [3D sketches: `spatial_sketch` and `sketch3d` › Turning a planar sketch into a 3D sketch](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#turning-a-planar-sketch-into-a-3d-sketch)
- [3D sketches: `spatial_sketch` and `sketch3d` › Curves of 3D sketches that grow walls and surfaces](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#curves-of-3d-sketches-that-grow-walls-and-surfaces)
