# `panelize`

It has no kernel family of its own: each slab is the geometry kernel's extrusion of a body face and booleans.

A feature definition of type `panelize` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Panelize](../topics/panelize.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body`, `faces` |  |  |  |  | planar faces of the body (a face that is not planar fails: `a face to panelize is not planar: panels are made of planar faces`, the face in its places), each listed once, at least one. |
| `thickness` | value | mm |  |  | (a slot, mm, > 0; `the panel thickness must be greater than zero` otherwise): each face's slab is the face extruded this far into the body, intersected with it. |
| `remove_remainder` | boolean |  | `false` | no | (default false): the body left after this step is removed (the block inside a cabinet, on the last step). |
| `sheet_parts` | boolean |  | `false` | no | (default false) and `rules`: each panel a sheet part, see Panelize's Sheet Parts. |
| `result` |  |  |  | no | `bodies` (default) or `components`. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "panelize", "body": "F1.b0", "faces": ["F1:side3", "F1:side1"], "thickness": "18 mm"}
{"type": "panelize", "body": "F1.b0", "faces": ["F1:top", "F1:bottom"], "thickness": "t",
 "result": "components", "remove_remainder": true}
```

## In the reference

It has no kernel family of its own: each slab is the geometry kernel's extrusion of a body face and booleans.

```json
{"type": "panelize", "body": "F1.b0", "faces": ["F1:side3", "F1:side1"], "thickness": "18 mm"}
{"type": "panelize", "body": "F1.b0", "faces": ["F1:top", "F1:bottom"], "thickness": "t",
 "result": "components", "remove_remainder": true}
```

- `body`, `faces`: planar faces of the body (a face that is not planar fails: `a face to panelize is not planar: panels are made of planar faces`, the face in its places), each listed once, at least one.
- `thickness` (a slot, mm, > 0; `the panel thickness must be greater than zero` otherwise): each face's slab is the face extruded this far into the body, intersected with it. Each slab is a body of its own, `<feature>.b<i>` for the i-th face; several solids of one slab are one body.
- What is left of the body (the slabs cut off) stays the body, with its id, so the next Panelize works on it: panels made in an earlier step run through the corners, and the order of the steps decides the joints. Nothing left removes the body.
- `remove_remainder` (default false): the body left after this step is removed (the block inside a cabinet, on the last step).
- `sheet_parts` (default false) and `rules`: each panel a sheet part, see Panelize's Sheet Parts.
- The slabs of one step must not overlap: faces that meet at an edge go in separate steps.
- `result`: `bodies` (default) or `components`. With `components` the document adds a `component_from_bodies` feature right after the Panelize for each panel, in the same undo step: each panel moves into a component of its own, placed where it is. An edit keeps those in step (new faces get one, faces gone and a change to `bodies` remove them; a component that has features, occurrences or drawings of its own refuses that: `Left has features, occurrences or drawings of its own; delete them first, or keep Result Components`). They use the panels, so the Panelize is deleted with its dependents.
- Names: after the recompute, a panel without a name is named by its face's outward normal in the component's axes, `Left` (−X), `Right` (+X), `Front` (−Y), `Back` (+Y), `Bottom` (−Z), `Top` (+Z), else `Panel <n>` (the face's place in `faces`), unique among the bodies of its component (`Left (2)`); the component made for it takes the same name.
- Materials: when the Panelize is added or edited, each panel without looks of its own takes the body's material and appearance (with `components` also the default material of the body's component, which its own component would not give it).

A cabinet of a box is three steps: the sides, the back, then the top and bottom with `remove_remainder`. A 600 × 400 × 300 box with 18 mm panels gives sides of 2 160 000 mm³, a back of 3 045 600 mm³ and a top and bottom of 3 878 064 mm³ each, and no remainder.
