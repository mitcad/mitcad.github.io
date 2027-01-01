# `mirror`

A mirror makes the mirror image of bodies, features, faces or components about a plane: a pattern of one copy, element 1, whose faces are named `<mirror>:inst1(<face>)`.

A feature definition of type `mirror` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › mirror](../topics/feature-definitions.md#mirror).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `objects` |  |  |  |  | what is mirrored, as a pattern's (Patterns): `{"type": "bodies", "bodies": […]}`, `{"type": "features", "features": […]}`, `{"type": "faces", "body": …, "faces": […]}` or `{"type": "components",`… |
| `plane` |  |  |  |  | the mirror plane: an origin plane (`"xy"`, `"xz"`, `"yz"`), a construction plane, a planar face, or a fixed plane `{"origin": [x, y, z], "normal": [x, y, z]}`. |
| `plane_occurrence` |  |  |  |  | (a mirror of components): the absolute path of the occurrence whose component the plane is geometry of; left out, the mirror's own component. |
| `combine` | boolean |  | `false` | no | (default false; bodies only): joins each image to its original when they touch ([Images joined to a nearly symmetric body](../topics/feature-definitions.md#images-joined-to-a-nearly-symmetric-body)). |
| `combine_any` |  |  |  |  | (with `combine`): each image joins every body of the mirror it touches, the mirrored bodies and the images before it, not only its original, as a pattern's `combine_any`. |
| `compute` |  |  |  |  | (features): `adjust`, `identical` or `optimized`, as a pattern's ([Mirrored features rebuilt at their image](../topics/feature-definitions.md#mirrored-features-rebuilt-at-their-image)). |
| `original_bodies` |  |  | `on the feature's participants` | no | (features): the copies act only on the bodies each feature changed where the feature has no participants of its own; by default on the feature's participants, every body without them. |
| `edges_by_name` | boolean |  | `false` | no | (features; default false, written only when set): the images of fillets and chamfers round only the edges they have by name (Fillets and chamfers of a mirror's… |
| `about_centre` |  |  |  |  | (components): turn each copy about the centre of its component's contents (Mirror of components about the centre of their… |
| `mirror_images`, `mirrored` |  |  |  |  | (components): a component symmetric about none of its own planes gets a mirrored component of its own, which `mirrored` lists ([Mirrored asymmetric components](../topics/splits.md#mirrored-asymmetric-components)). |
| `scale`, `scale_groups` |  |  |  |  | as a pattern's with two elements: the image scaled by the factor about its own centre (`scale_groups` 2 at most: the original's and the image's run, or one run over the copies of patterns among the features). |
| `context`, `released` |  |  |  |  | (components): as a pattern's; a released copy of a mirror has the step `[1, 0, 0]`. |
| `faces` |  |  |  |  | among the objects and their caps: Patterns of faces; a mirror of faces onto themselves warns (Copies that add… |
| `compute` |  |  |  |  | `optimized`: [Optimized copies of the faces](../topics/feature-definitions.md#optimized-copies-of-the-faces); |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "combine": false,
    "compute": "adjust",
    "objects": {
      "bodies": [
        "F2.b0"
      ],
      "type": "bodies"
    },
    "plane": "yz",
    "type": "mirror"
  }
}
```

## In the reference

A mirror makes the mirror image of bodies, features, faces or components about a plane: a pattern of one copy, element 1, whose faces are named `<mirror>:inst1(<face>)`.

```json
{"type": "mirror", "objects": {"type": "bodies", "bodies": ["F2.b0"]},
 "plane": "yz", "combine": false, "compute": "adjust"}
```

- `objects`: what is mirrored, as a pattern's ([Patterns](../topics/feature-definitions.md#patterns)): `{"type": "bodies", "bodies": […]}`, `{"type": "features", "features": […]}`, `{"type": "faces", "body": …, "faces": […]}` or `{"type": "components", "occurrences": […]}`. Mirrored bodies are new bodies.
- `plane`: the mirror plane: an origin plane (`"xy"`, `"xz"`, `"yz"`), a construction plane, a planar face, or a fixed plane `{"origin": [x, y, z], "normal": [x, y, z]}`.
- `plane_occurrence` (a mirror of components): the absolute path of the occurrence whose component the plane is geometry of; left out, the mirror's own component.
- `combine` (default false; bodies only): joins each image to its original when they touch ([Images joined to a nearly symmetric body](../topics/feature-definitions.md#images-joined-to-a-nearly-symmetric-body)).
- `combine_any` (with `combine`): each image joins every body of the mirror it touches, the mirrored bodies and the images before it, not only its original, as a pattern's `combine_any`.
- `compute` (features): `adjust`, `identical` or `optimized`, as a pattern's ([Mirrored features rebuilt at their image](../topics/feature-definitions.md#mirrored-features-rebuilt-at-their-image)).
- `original_bodies` (features): the copies act only on the bodies each feature changed where the feature has no participants of its own; by default on the feature's participants, every body without them. Fillets and chamfers among the features are repeated on the images as in a pattern ([Fillets and chamfers among the features](../topics/feature-definitions.md#fillets-and-chamfers-among-the-features)).
- `edges_by_name` (features; default false, written only when set): the images of fillets and chamfers round only the edges they have by name ([Fillets and chamfers of a mirror's images](../topics/feature-definitions.md#fillets-and-chamfers-of-a-mirrors-images)).
- `about_centre` (components): turn each copy about the centre of its component's contents ([Mirror of components about the centre of their contents](../topics/feature-definitions.md#mirror-of-components-about-the-centre-of-their-contents)).
- `mirror_images` and `mirrored` (components): a component symmetric about none of its own planes gets a mirrored component of its own, which `mirrored` lists ([Mirrored asymmetric components](../topics/splits.md#mirrored-asymmetric-components)).
- `scale` and `scale_groups`: as a pattern's with two elements: the image scaled by the factor about its own centre (`scale_groups` 2 at most: the original's and the image's run, or one run over the copies of patterns among the features). `scale_copies`, `scales`, `scale_center`, `scale_about` and `skipped_copies` as a pattern's.
- `context` and `released` (components): as a pattern's; a released copy of a mirror has the step `[1, 0, 0]`.

What mirrors share with patterns is written once, in [Patterns](../topics/feature-definitions.md#patterns):

- `faces` among the objects and their caps: [Patterns of faces](../topics/feature-definitions.md#patterns-of-faces); a mirror of faces onto themselves warns ([Copies that add nothing](../topics/feature-definitions.md#copies-that-add-nothing));
- fillets, chamfers, threads and drafts among the features (a modelled thread's image is left-handed): [Fillets and chamfers among the features](../topics/feature-definitions.md#fillets-and-chamfers-among-the-features);
- `compute` `optimized`: [Optimized copies of the faces](../topics/feature-definitions.md#optimized-copies-of-the-faces);
- surface features: [Patterns of surface features](../topics/feature-definitions.md#patterns-of-surface-features);
- components, `plane_occurrence` and `about_centre`: [Patterns of components](../topics/feature-definitions.md#patterns-of-components);
- sheet metal bodies and Sheet Cuts across bends: [Mirrors and patterns of sheet metal bodies](../topics/feature-definitions.md#mirrors-and-patterns-of-sheet-metal-bodies);
- new bodies a mirror makes take their source's material ([Bodies](../topics/bodies.md)).

#### Mirrored features rebuilt at their image

Mirrored features take a pattern's `compute`. With `adjust` an extrusion whose end depends on bodies (to the next face, up to an object, through all bodies; a sketch profile or a body face) is built again at the image, as a pattern's copies are: its profile, start offset and direction reflected, its end found again there, so that the image of a boss extruded to the next face ends on the face below it on its side, however far the body's other side lies. So is a rib or a web whose tool depends on bodies (To Next, or Extend Ends): its curves and sketch plane reflected, its sides taken about the reflected plane so that the image grows and lies where the original's mirror image does (a rib's flip, direction and the far side of Normal to Curves are the images of the original's, its side 1 and side 2 change places in the reflected plane; a web, grown along the sketch normal, is flipped there), and its next faces found again at the image. Any other tool (an extrusion by distances, a primitive, a rib or web by a depth without Extend Ends, a hole, a revolution) is reflected as the finished body; `identical` and `optimized` reflect every one. An up to an object extent keeps its object, as in a pattern: the image of a boss up to a face on the original's side runs to that face too (`identical` reflects it instead).

A mirror of features added or edited without `compute` gets `adjust`, stored with it. A mirror read from a design file without `compute` works as `adjust` but reflects every finished tool, until it is edited.

A pattern with `adjust` whose features include a mirror with `adjust` stored builds the mirrored tool again at each of its copies as well, so that each copy of the image ends on that copy's bodies; where the mirror reflects its finished tool (no `compute` stored, or `identical`, `optimized`), the pattern moves that reflected tool, and a pattern with `identical` or `optimized` moves every tool.

The `.f3d` import maps the file's compute option, as for patterns; the FreeCAD import gives its mirrors of features `identical`, as its patterns (FreeCAD reflects the features' shapes), and maps a Scaled transformation after a mirror to `scale`.

#### Images joined to a nearly symmetric body

The mirror image of a nearly symmetric body lies on the body almost everywhere, nearly but not exactly, and a boolean of the whole shapes intersects every such pair of faces (minutes for free-form faces, often with a wrong result). `combine` therefore joins an image that differs from its body in at most half of the faces of each only where they differ by more than 0.1 mm: material of the image within 0.1 mm of the body's faces is left out, and an image that differs nowhere by more gives the body unchanged. Any other image is joined whole. `MITCAD_NO_NEAR_COPIES=1` joins every image whole (for comparisons).

#### Fillets and chamfers of a mirror's images

```json
{"type": "mirror", "objects": {"type": "features", "features": ["F61", "F62", "F64"]},
 "plane": {"origin": [0, 250, 0], "normal": [0, -1, 0]}, "edges_by_name": true}
```

With `edges_by_name` the images of the fillets and chamfers among the mirrored features round only the edges the images have by their names: each edge's name with the mirrored features' faces renamed as their images (`<mirror>:inst1(…)`), the faces of other features kept. An edge between a mirrored boss and a face of another feature that the image does not stand on (at the mirrored place the boss stands on another face, the opposite side wall) is left out at the image, without a warning. By default such an edge is looked for at its mirrored place (the edge whose middle, direction and length are the original's mirrored) and rounded there. A fillet none of whose edges the images have by name is repeated nowhere, which is no failure. Drafts and threads among the features are repeated either way.

The `.ipt` import tries its mirrors of features that hold a fillet or a chamfer with `edges_by_name` first, then without it (the history tells which): a part's mirror of two bosses rounded where they meet one side wall has, in the file, no rounding where their images meet the opposite wall.

#### Mirror of components about the centre of their contents

```json
{"type": "mirror", "objects": {"type": "components", "occurrences": ["O1/O3"]},
 "plane": "yz", "about_centre": true}
```

Each copy of a mirror of components is an occurrence placed by `R ∘ P ∘ S_c`: `R` the mirror, `P` the source's placement in the mirror's component, `S_c` the reflection in one of the component's own planes through `c`, the centre of the bounding box of its bodies and its occurrences' bodies at that point of the timeline (in its own coordinates; its origin when it has none). Two reflections make the placement rigid, and the copy's `step` is `[1, 0, 0]`. The copy fills the box the mirror image fills, whatever the plane (XY, XZ, YZ, a plane of another occurrence with `plane_occurrence`): a component made by Extrude with New component, which keeps its parent's origin, is mirrored where its contents' image is. The mirror reads the component's bodies through the evaluation, so the copy follows when they change.

Which of its planes `S_c` reflects in decides how the copy is turned: the copy is the exact mirror image of contents symmetric about that plane. The mirror tests the component's planes through `c` with the Symmetry Check's rules (on all the bodies of the contents together, as placed in the component) and takes the first that every face is symmetric about within the design's tolerance (its join tolerance where it has one, else 0.01 mm):

1. the plane at right angles to the local axis least aligned with the mirror normal (X, then Y, then Z on a tie): a copy that already was the exact mirror image keeps its placement;
1. then the X, Y and Z planes, in that order.

A plane about which the kernel cannot class every face (the Symmetry Check's computation failure) is not taken, and the next plane is tested. The curved sides of an extruded sketch (lettering, splines: linear extrusions of free-form curves) are classed exactly, by the control nets of the extrusions over their faces.

A component symmetric about any of its own planes thus comes out as its exact mirror image on any mirror plane: lettering extruded 5 mm from XY is symmetric about its Z mid-plane only, and mirrored in XY it moves down, in YZ it turns half a turn about Y, in XZ about X, as a Mirror of its bodies would read. A component symmetric about none of its planes, one without bodies, or one the kernel cannot test about any of them (the test fails the feature only where it runs out of memory, which says nothing of the contents) is reflected in the plane of step 1 and comes out turned, not mirrored, unless the mirror has `mirror_images`: then a component the kernel tested about at least one of its planes and found symmetric about none gets a mirrored component of its own, its exact mirror image ([Mirrored asymmetric components](../topics/splits.md#mirrored-asymmetric-components)).

`about_centre` (`true`, `false` or left out) chooses that rule: a mirror of components added or edited by a command without it gets `true`; a mirror read from a design file without it, and one with `false`, turns its copies about the component's own origin plane at right angles to the mirror plane, which mirrors only the component's origin (joints on the copies keep their places on opening). A mirror of bodies, features or faces keeps no `about_centre`.

Rectangular, Circular and Path Pattern and Pattern at Points of components, the `.f3d` import's component mirrors (which mirror bodies) and a Build mount's mirrored copy of a bracket centred on its origin do not use this rule.
