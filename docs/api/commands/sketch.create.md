# `sketch.create`

Adds a planar sketch at the timeline marker.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.create", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `context` | string |  |  | no | Where the active component is seen (its first occurrence path when left out) |
| `frame` | object |  |  | no | Its own frame on the plane |
| `name` | string |  |  | no | Its name; default the next Sketch<n> |
| `occurrence` | string |  |  | no | Where the plane was picked: the occurrence path of another component's plane |
| `origin` | string or object |  |  | no | Its origin on the plane: "face_center" of a planar face, {"vertex", "body"}, {"edge", "body"} (a circle's center, a line's middle) or {"point": "F7"}; default the plane's own |
| `plane` | string or object |  |  | no | Its plane: xy (the default), xz, yz, a construction plane "F5", a planar face {"face", "body"}, or a curved face {"face", "body", "developed": {"angle"}} |
| `project_face` | boolean |  | `false` | no | On a planar face: its outline projected into the sketch, linked (result: projected) |
| `project_face_construction` | boolean |  | `false` | no | With project_face: the outline's curves are construction geometry, bounding no profile |
| `upright` | boolean |  | `false` | no | Without frame: the frame that shows the design upright |

## Example

```json
{
  "cmd": "sketch.create"
}
```

```json
{
  "cmd": "sketch.create",
  "name": "Profile",
  "plane": "xz"
}
```

## Result

uid, name.

Notes: adds a planar sketch at the timeline marker; one undo step `Add Sketch2`; result `uid`, `name`; with `project_face`, `projected` (the outline's entities) or `warnings` (why it was not projected); refusals of a plane or an origin as in [A sketch's origin on its plane](../topics/sketch-commands.md#a-sketchs-origin-on-its-plane) and [Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces)

## Refusals and errors

- adds a planar sketch at the timeline marker; one undo step `Add Sketch2`; result `uid`, `name`; with `project_face`, `projected` (the outline's entities) or `warnings` (why it was not projected); refusals of a plane or an origin as in [A sketch's origin on its plane](../topics/sketch-commands.md#a-sketchs-origin-on-its-plane) and [Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces)

## Also described in

- [Identities and names › A face sketch keeps its place when the face tilts](../topics/identities-and-names.md#a-face-sketch-keeps-its-place-when-the-face-tilts)
- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [References between the entries of a command array](../topics/references-between-the-entries-of-a-command-array.md)
- [Feature definitions › sketch › Plane, origin and frame of a sketch](../topics/feature-definitions.md#plane-origin-and-frame-of-a-sketch)
- [Sketch-wide behaviour › A sketch's curves in an IGES file](../topics/sketch-wide-behaviour.md#a-sketchs-curves-in-an-iges-file)
- [Sketch commands](../topics/sketch-commands.md)
- [Sketch commands › An upright sketch frame](../topics/sketch-commands.md#an-upright-sketch-frame)
- [Sketch commands › A sketch's origin on its plane](../topics/sketch-commands.md#a-sketchs-origin-on-its-plane)
- [Sketch commands › Redefine Sketch Plane](../topics/sketch-commands.md#redefine-sketch-plane)
- [Sketch commands › Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces)
- [One sketch per DXF layer](../topics/one-sketch-per-dxf-layer.md)
- [Profiles › Profile selections](../topics/profiles.md#profile-selections)
- [Projections › The face's outline in a sketch on a face](../topics/projections.md#the-faces-outline-in-a-sketch-on-a-face)
- [Projections › The face's outline as construction geometry](../topics/projections.md#the-faces-outline-as-construction-geometry)
- [Geometry of other components](../topics/geometry-of-other-components.md)
- [Feature definitions › coordinate_system](../topics/feature-definitions.md#coordinate_system)
- [Bodies › Designs without bodies linked for their sketches and construction geometry](../topics/bodies.md#designs-without-bodies-linked-for-their-sketches-and-construction-geometry)
- [Insert Sheet Parts](../topics/insert-sheet-parts.md)
- [When components were made and copied](../topics/when-components-were-made-and-copied.md)
- [Mesh tools for reverse engineering › Mesh sections into sketches](../topics/mesh-tools-for-reverse-engineering.md#mesh-sections-into-sketches)
