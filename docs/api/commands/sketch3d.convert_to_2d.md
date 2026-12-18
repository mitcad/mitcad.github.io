# `sketch3d.convert_to_2d`

Turns a 3D sketch whose geometry lies in its plane back into a planar sketch.

A command of [3D sketches: `spatial_sketch` and `sketch3d` › Turning a 3D sketch back into 2D](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#turning-a-3d-sketch-back-into-2d). Run as `{"cmd": "sketch3d.convert_to_2d", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |

## Example

```json
{
  "cmd": "sketch3d.convert_to_2d",
  "sketch": "F1"
}
```

## Result

the same feature as a planar sketch with its ids kept: `kept` {`points`, `curves`, `texts`, `constraints`, `dimensions`}, `dropped`, `projected`, `notes`, `rewritten` [{`uid`, `name`}] and `dof`; refused naming what lies out of the plane or the features in the way

## Refusals and errors

- the same feature as a planar sketch with its ids kept: `kept` {`points`, `curves`, `texts`, `constraints`, `dimensions`}, `dropped`, `projected`, `notes`, `rewritten` [{`uid`, `name`}] and `dof`; refused naming what lies out of the plane or the features in the way

## In the reference

```json
{"cmd": "sketch3d.convert_to_2d", "sketch": "F1"}
```

→ `{"uid": "F1", "name": "Sketch1", "type": "sketch", "kept": {"points": ["p5", "p6", "p7", "p8"], "curves": ["c1", "c2", "c3", "c4"], "texts": [], "constraints": ["k1", "k2", "k3", "k4"], "dimensions": ["k5", "k6"]}, "dropped": ["k7", "k8"], "projected": [], "notes": [], "rewritten": [], "dof": 0}`

## Also described in

- [Convert to 3D Sketch with dimensions from a midpoint](../topics/convert-to-3d-sketch-with-dimensions-from-a-midpoint.md)
- [Symmetry about a center: imports, drags and 3D sketches](../topics/symmetry-about-a-center-imports-drags-and-3d-sketches.md)
- [3D sketches: `spatial_sketch` and `sketch3d` › Turning a planar sketch into a 3D sketch](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#turning-a-planar-sketch-into-a-3d-sketch)
- [3D sketches: `spatial_sketch` and `sketch3d` › Turning a 3D sketch back into 2D](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#turning-a-3d-sketch-back-into-2d)
- [3D sketches: `spatial_sketch` and `sketch3d` › Curves of 3D sketches that grow walls and surfaces](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#curves-of-3d-sketches-that-grow-walls-and-surfaces)
