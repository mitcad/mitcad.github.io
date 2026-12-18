# `sketch3d.create`

Adds a 3D sketch at the timeline marker.

A command of [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md). Run as `{"cmd": "sketch3d.create", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | no | Its name; default the next 3DSketch<n> |
| `support` | string or object |  |  | no | What its frame follows: xy (the default), xz, yz, a construction plane "F5" or a planar face {"face", "body"} |

## Example

```json
{
  "cmd": "sketch3d.create"
}
```

```json
{
  "cmd": "sketch3d.create",
  "name": "Route",
  "support": "xz"
}
```

## Result

uid, name.

`uid`, `name` (`3DSketch1`)

## Refusals and errors

- **One edit, one undo step.** Every `sketch3d.*` command but `sketch3d.create` names its sketch (`"sketch": "F2"`) and is one edit of the model: a segment or arc with its new points, attachments, axis or normal alignment, tangency and dimensions is solved with the support and the sources where they are now and taken whole, as one undo step (`Add Line in 3DSketch1`); one that does not solve, or whose input is invalid, is refused with nothing changed (definition, parameters, ids, history).
- Refused input: a coordinate that is not finite, a segment, radius or spacing of an arc's ends or of a spline's successive points at most 1e-6 mm, three Three-Point points on one line, a sense without an axis, a field of another mode, a driving spline length.

## In the reference

**One edit, one undo step.** Every `sketch3d.*` command but `sketch3d.create` names its sketch (`"sketch": "F2"`) and is one edit of the model: a segment or arc with its new points, attachments, axis or normal alignment, tangency and dimensions is solved with the support and the sources where they are now and taken whole, as one undo step (`Add Line in 3DSketch1`); one that does not solve, or whose input is invalid, is refused with nothing changed (definition, parameters, ids, history). Refused input: a coordinate that is not finite, a segment, radius or spacing of an arc's ends or of a spline's successive points at most 1e-6 mm, three Three-Point points on one line, a sense without an axis, a field of another mode, a driving spline length. Consistent redundant relations are kept with one warning (`a relation is redundant: ...`, its detail `k7 is redundant: ...`) and take no freedom; the query marks them `redundant`.

## Also described in

- [Identities and names › A face sketch keeps its place when the face tilts](../topics/identities-and-names.md#a-face-sketch-keeps-its-place-when-the-face-tilts)
- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
