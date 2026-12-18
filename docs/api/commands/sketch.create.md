# `sketch.create`

Adds a planar sketch at the timeline marker.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.create", …}`.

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

Notes: result `uid`, `name`; with `project_face`, `projected` (the outline's entities) or `warnings` (why it was not projected)

## In the reference

Every `sketch.*` command but `sketch.create` names its sketch with `"sketch": "F1"` and is one undo step (`Add Line to Sketch1`). An edit works on a copy of the definition: the sketch is solved from the edited positions with the current parameter values and the solution is stored. An edit after which the sketch no longer solves is rejected, naming the constraints in conflict, as is a constraint or driving dimension the others already imply (add the dimension driven instead).

## Also described in

- [Identities and names › A face sketch keeps its place when the face tilts](../topics/identities-and-names.md#a-face-sketch-keeps-its-place-when-the-face-tilts)
- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Feature definitions › Profile selections](../topics/feature-definitions.md#profile-selections)
- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Sketch commands](../topics/sketch-commands.md)
- [Sketch commands › The face's outline in a sketch on a face](../topics/sketch-commands.md#the-faces-outline-in-a-sketch-on-a-face)
- [Sketch commands › An upright sketch frame](../topics/sketch-commands.md#an-upright-sketch-frame)
- [Sketch commands › Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces)
- [The face's outline as construction geometry](../topics/the-faces-outline-as-construction-geometry.md)
- [A sketch's origin on its plane](../topics/a-sketchs-origin-on-its-plane.md)
- [Designs without bodies linked for their sketches and construction geometry](../topics/designs-without-bodies-linked-for-their-sketches-and-construction-geometry.md)
- [A sketch's curves in an IGES file](../topics/a-sketchs-curves-in-an-iges-file.md)
- [Geometry of other components](../topics/geometry-of-other-components.md)
- [Redefine Sketch Plane](../topics/redefine-sketch-plane.md)
- [Coordinate System](../topics/coordinate-system.md)
- [References between the entries of a command array](../topics/references-between-the-entries-of-a-command-array.md)
- [Mesh tools for reverse engineering › Mesh sections into sketches](../topics/mesh-tools-for-reverse-engineering.md#mesh-sections-into-sketches)
