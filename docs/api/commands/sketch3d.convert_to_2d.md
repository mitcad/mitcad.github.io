# `sketch3d.convert_to_2d`

Turns a 3D sketch whose geometry lies in its plane back into a planar sketch.

A command of [3D sketch commands › Turning a 3D sketch back into 2D](../topics/3d-sketch-commands.md#turning-a-3d-sketch-back-into-2d). Run as `{"cmd": "sketch3d.convert_to_2d", …}`.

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

the same feature as a planar sketch with its ids kept: `uid`, `name`, `type` (`sketch`), `kept` {`points`, `curves`, `texts`, `constraints`, `dimensions`}, `dropped`, `projected`, `notes`, `rewritten` [{`uid`, `name`}] and `dof`; refused naming what lies out of the plane or the features in the way

## Refusals and errors

- the same feature as a planar sketch with its ids kept: `uid`, `name`, `type` (`sketch`), `kept` {`points`, `curves`, `texts`, `constraints`, `dimensions`}, `dropped`, `projected`, `notes`, `rewritten` [{`uid`, `name`}] and `dof`; refused naming what lies out of the plane or the features in the way

## In the reference

```json
{"cmd": "sketch3d.convert_to_2d", "sketch": "F1"}
```

→ `{"uid": "F1", "name": "Sketch1", "type": "sketch", "kept": {"points": ["p5", "p6", "p7", "p8"], "curves": ["c1", "c2", "c3", "c4"], "texts": [], "constraints": ["k1", "k2", "k3", "k4"], "dimensions": ["k5", "k6"]}, "dropped": ["k7", "k8"], "projected": [], "notes": [], "rewritten": [], "dof": 0}`

## Also described in

- [Kinds of sketch constraints › Symmetry about a center point](../topics/kinds-of-sketch-constraints.md#symmetry-about-a-center-point)
- [Feature definitions › spatial_sketch › Curves of a 3D sketch that grow walls and surfaces](../topics/feature-definitions.md#curves-of-a-3d-sketch-that-grow-walls-and-surfaces)
- [3D sketch commands › Turning a planar sketch into a 3D sketch](../topics/3d-sketch-commands.md#turning-a-planar-sketch-into-a-3d-sketch)
- [3D sketch commands › Turning a planar sketch into a 3D sketch › Dimensions from a midpoint in a conversion](../topics/3d-sketch-commands.md#dimensions-from-a-midpoint-in-a-conversion)
- [3D sketch commands › Turning a 3D sketch back into 2D](../topics/3d-sketch-commands.md#turning-a-3d-sketch-back-into-2d)
- [Queries › sketch3d](../topics/queries.md#sketch3d)
