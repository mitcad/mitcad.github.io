# `silhouette_curve`

`silhouette_curve` makes the curves on faces where they turn away from a direction (their normal is square to it), or, with an angle, where their draft along it is that angle (an isocline).

A feature definition of type `silhouette_curve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Trim, Extend, Break and Offset in a 3D sketch › silhouette_curve](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md#silhouette_curve).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `faces` |  |  |  |  | faces of bodies or surface bodies (`{"body", "face"}`), and `bodies`: whole bodies, every face of each. |
| `direction` |  |  |  |  | a reference as a [draft's](../topics/feature-definitions.md#draft) `pull`: an axis, a straight edge or a sketch line, a face or an edge of revolution (its axis), or a plane's normal, a planar face's into its material. |
| `flip` | boolean |  | `false` | no | (default false, left out when saved): the direction reversed. |
| `angle` | value | rad |  | no | (a value, radians as a number; optional, left out: 0): the draft along the direction on the curves: the outward normal makes 90 degrees less this angle with the direction. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "silhouette_curve", "bodies": ["F2.b0"], "direction": "z"}
{"type": "silhouette_curve", "faces": [{"body": "F1.b0", "face": "F1:side0"}],
 "direction": {"body": "F1.b0", "face": "F1:top"}, "flip": true, "angle": "3 deg"}
```

## In the reference

`silhouette_curve` makes the curves on faces where they turn away from a direction (their normal is square to it), or, with an angle, where their draft along it is that angle (an isocline). It is the natural parting line of a body along its pull direction:

```json
{"type": "silhouette_curve", "bodies": ["F2.b0"], "direction": "z"}
{"type": "silhouette_curve", "faces": [{"body": "F1.b0", "face": "F1:side0"}],
 "direction": {"body": "F1.b0", "face": "F1:top"}, "flip": true, "angle": "3 deg"}
```

- `faces`: faces of bodies or surface bodies (`{"body", "face"}`), and `bodies`: whole bodies, every face of each. One of the two at least (`a silhouette curve needs faces or bodies`); a face or a body twice is refused. A mesh body has no surfaces and is refused. They are bodies of the feature's own component.
- `direction`: a reference as a [draft's](../topics/feature-definitions.md#draft) `pull`: an axis, a straight edge or a sketch line, a face or an edge of revolution (its axis), or a plane's normal, a planar face's into its material.
- `flip` (default false, left out when saved): the direction reversed. A silhouette is the same both ways; with an angle it changes the side.
- `angle` (a value, radians as a number; optional, left out: 0): the draft along the direction on the curves: the outward normal makes 90 degrees less this angle with the direction. Positive where the face narrows along the direction, as a positive draft leans it. Between -90 and 90 degrees, neither included.
- **No curve.** A planar face has none, nor a cylinder or a cone along the direction: their draft is the same all over. Where no face has any the feature fails in words (`the faces nowhere turn away from the direction: they have no silhouette along it; pick another direction or other faces`). A sharp edge between a face that leans one way and one that leans the other lies on no such curve and is not made one.
- **Pieces.** Each face's curves are joined where they meet at the faces' shared edges (within 0.01 mm; the ends are put together). The runs come in the order of the faces: as picked, then the bodies', each body's faces in their order, a run at its first piece; the pieces are `F5:curve1`, `F5:curve2`, ... run after run. Where three pieces or more meet the runs end. A curve along an edge that both its faces give is kept once. Several runs are drawn and taken as [Curves in several runs](../topics/curves-in-several-runs.md) says; one run is a [path](../topics/references-to-geometry.md#paths).
- The curves follow the faces when the body changes. They lie on the faces, so Split Face and Trim take them as a tool, and the edges Split Face makes there are a parting line for [Draft from a parting line](../topics/feature-definitions.md#draft-from-a-parting-line).

What it finds is then made exact: on a torus or another surface of revolution about the direction the circle it is, else its points moved onto the exact place on the surface and joined by a cubic B-spline within 1e-7 mm.
