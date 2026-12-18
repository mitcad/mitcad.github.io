# `base`

Bodies without history: the bodies of imported files, of the `.f3d` import's stored bodies and of the imports' fallbacks, pasted bodies and a linked design's bodies.

A feature definition of type `base` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › base](../topics/feature-definitions.md#base).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `source` |  |  |  |  | where the bodies came from (a file name or a label). |
| `operation` |  |  |  | no | `new_body` (default; body i is `<feature>.b<i>`, named after its `name`, made unique with ` (2)`, …), or `join`, `cut`, `intersect` with `participants` (all bodies when empty), with the same results as an extrusion's. |
| `replaces` |  |  |  |  | `["F2.b0", …]` (new bodies only): body i takes the id and display name of the i-th listed body, so later features that use that body continue on the new one; listed bodies beyond the new ones are removed. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "base", "source": "bracket.step",
 "bodies": [{"name": "Bracket", "color": [0.8, 0.8, 0.8],
             "brep": {"format": "occt", "compression": "zlib", "size": 6146, "data": "eJy1V..."}},
            {"name": "Scan", "mesh": true, "brep": {…}}],
 "operation": "new_body", "participants": []}
```

## In the reference

Bodies without history: the bodies of imported files, of the `.f3d` import's stored bodies and of the imports' fallbacks, pasted bodies and a linked design's bodies. Usually made with `import_file`, `paste_bodies` or the [shape API](../topics/import-and-export.md#base-features-from-shapes), not written by hand.

```json
{"type": "base", "source": "bracket.step",
 "bodies": [{"name": "Bracket", "color": [0.8, 0.8, 0.8],
             "brep": {"format": "occt", "compression": "zlib", "size": 6146, "data": "eJy1V..."}},
            {"name": "Scan", "mesh": true, "brep": {…}}],
 "operation": "new_body", "participants": []}
```

- `source`: where the bodies came from (a file name or a label).
- In a project the data is a reference into the project's store (`sha256` instead of `data`, see [Design files](../topics/files-and-version-history.md#design-files)). A linked design's body records the `material` and `appearance` (ids in this design) its source design gives it ([Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)); they do not change the body. `cage` (optional, per body): the control cage an imported Form body was made from, kept as data ([Control cages of imported Form bodies](../topics/feature-definitions.md#control-cages-kept-with-imported-bodies)).
- `operation`: `new_body` (default; body i is `<feature>.b<i>`, named after its `name`, made unique with ` (2)`, …), or `join`, `cut`, `intersect` with `participants` (all bodies when empty), with the same results as an extrusion's. Mesh bodies can only be new bodies; placed by a moved or turned occurrence they are measured and reported where the design shows them, like other bodies.
- `replaces`: `["F2.b0", …]` (new bodies only): body i takes the id and display name of the i-th listed body, so later features that use that body continue on the new one; listed bodies beyond the new ones are removed. The imports' fallbacks use it.

Faces are `<feature>:import(<j>)`, j counting the faces of all bodies in order (body 0's first) in the kernel's face order, so the names stay as long as the data does. Edges and vertices follow: `E{F4:import(0)|F4:import(3)}`.
