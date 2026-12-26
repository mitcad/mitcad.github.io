# `sketch3d.convert`

Turns a planar sketch into a 3D sketch in place.

A command of [3D sketch commands › Turning a planar sketch into a 3D sketch](../topics/3d-sketch-commands.md#turning-a-planar-sketch-into-a-3d-sketch). Run as `{"cmd": "sketch3d.convert", …}`.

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

the same feature as a 3D sketch with its ids kept: `uid`, `name`, `type` (`spatial_sketch`), `kept` {`points`, `curves`, `texts`, `constraints`, `dimensions`} (the planar ids kept), `in_plane` (the constraints and dimensions kept in plane), `coincident` (kept as 3D coincidences), `fixes` (the new in-plane fixes), `on_sketch_plane` {`relation`, `points`}, `attachments` (made for linked projections), `references` (projected curves made reference curves), `dropped` (points of those curves that nothing else used), `rewritten` [{`uid`, `name`}], `planar` (what it keeps in the plane, below), `warnings` (what it does not keep, below; left out when nothing), `midpoints` (points made at midpoints, below; left out when none) and `status` (as an edit's); refused as a whole, naming the features in the way

## Refusals and errors

- the same feature as a 3D sketch with its ids kept: `uid`, `name`, `type` (`spatial_sketch`), `kept` {`points`, `curves`, `texts`, `constraints`, `dimensions`} (the planar ids kept), `in_plane` (the constraints and dimensions kept in plane), `coincident` (kept as 3D coincidences), `fixes` (the new in-plane fixes), `on_sketch_plane` {`relation`, `points`}, `attachments` (made for linked projections), `references` (projected curves made reference curves), `dropped` (points of those curves that nothing else used), `rewritten` [{`uid`, `name`}], `planar` (what it keeps in the plane, below), `warnings` (what it does not keep, below; left out when nothing), `midpoints` (points made at midpoints, below; left out when none) and `status` (as an edit's); refused as a whole, naming the features in the way

## In the reference

```json
{"cmd": "sketch3d.convert", "sketch": "F1"}
```

→ `{"uid": "F1", "name": "Sketch1", "type": "spatial_sketch", "kept": {"points": ["p5", "p6", "p7", "p8"], "curves": ["c1", "c2", "c3", "c4"], "texts": [], "constraints": ["k1", "k2", "k3", "k4"], "dimensions": ["k5", "k6"]}, "in_plane": ["k1", "k2", "k3", "k4", "k5", "k6"], "coincident": [], "fixes": ["k7"], "on_sketch_plane": {"relation": "k8", "points": ["p5", "p6", "p7", "p8"]}, "attachments": [], "references": [], "dropped": [], "rewritten": [], "status": {"dof": 0, "fully_constrained": true, ...}}`

The app's Sketch Palette has a `3D Sketch` box for the open sketch, and the Browser's and timeline's menus of a planar sketch `Convert to 3D Sketch`; an agent's `sketch3d.convert` of the sketch it has open switches the editor the same way.

## Also described in

- [Kinds of sketch constraints › Symmetry about a center point](../topics/kinds-of-sketch-constraints.md#symmetry-about-a-center-point)
- [Feature definitions › spatial_sketch › Curves of a 3D sketch that grow walls and surfaces](../topics/feature-definitions.md#curves-of-a-3d-sketch-that-grow-walls-and-surfaces)
- [Feature definitions › equation_curve › An equation curve through a Move or a projection, and a Pipe's near pass](../topics/feature-definitions.md#an-equation-curve-through-a-move-or-a-projection-and-a-pipes-near-pass)
- [3D sketch commands › Turning a planar sketch into a 3D sketch](../topics/3d-sketch-commands.md#turning-a-planar-sketch-into-a-3d-sketch)
- [3D sketch commands › Turning a planar sketch into a 3D sketch › Dimensions from a midpoint in a conversion](../topics/3d-sketch-commands.md#dimensions-from-a-midpoint-in-a-conversion)
