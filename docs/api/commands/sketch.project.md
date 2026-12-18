# `sketch.project`

Projects edges, faces, vertices or another sketch's geometry into the sketch as fixed reference entities.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.project", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `assembly_link` | boolean |  | `false` | no | While the design is edited in place: an edge, face or vertex of the assembly around it stays linked to the assembly's file (implies linked) |
| `body` | string |  |  | no | The body of a topological source (F2.b0) |
| `construction` | boolean |  | `false` | no | The new curves are construction geometry |
| `context` | string |  |  | no | Where the active component is seen |
| `keep_source` | boolean |  | `false` | no | Without linked: the source is remembered, so that sketch.set_projection_link can link the projection later; not for a section |
| `linked` | boolean |  | `false` | no | Follows its source when the model changes |
| `occurrence` | string |  |  | no | Another component's geometry: the occurrence path that shows it |
| `position` | string |  |  | no | A saved assembly Position (its name or id): another component's edge, face or vertex, picked with occurrence, is seen and stays where that Position puts it (implies linked) |
| `section` | boolean |  | `false` | no | Where the sketch's plane cuts the source instead |
| `source` | string or object |  |  | no | An edge, face or vertex name of a body before the sketch, {"sketch": "F1", "curve": "c4"}, {"sketch": "F1", "point": "p3"}, {"sketch": "F1"} or {"feature": "F5"}, or an open edge of a surface body {"body": "F2.b0", "free_edges": {"opening": {"faces": [...]}, "at": [[x, y, z]]}} (not as a section); left out only for a whole body's section |

## Example

```json
{
  "cmd": "sketch.project",
  "linked": true,
  "sketch": "F3",
  "source": {
    "curve": "c4",
    "sketch": "F1"
  }
}
```

## Result

Notes: fixed reference entities, a curve or point the same as another of the source once; a planar B-spline seen edge on is the line between its extreme points, as a conic is; a linked projection follows its source when the model changes, each entity the fresh curve of its kind most like it (`by_geometry` in its record); a projection without `by_geometry` (imports, files written before it was kept) follows only a source whose curves come back of the same kinds, in the same order and joined the same way, or the same curves listed in another order or from another start, only moved or resized (each pairs with one of its kind, none is left over and nothing tears), and otherwise keeps its geometry and warns; one that cannot follow is repaired by [Project Again](../topics/projections.md#project-again); joined to the projected geometry already in the sketch, see [Projected outlines and their offsets](../topics/projections.md#projected-outlines-and-their-offsets)

## Also described in

- [Feature definitions › sketch › Projections stored in a sketch](../topics/feature-definitions.md#projections-stored-in-a-sketch)
- [Sketch-wide behaviour › The work steps of a sketch](../topics/sketch-wide-behaviour.md#the-work-steps-of-a-sketch)
- [Sketch-wide behaviour › A sketch's curves in an IGES file](../topics/sketch-wide-behaviour.md#a-sketchs-curves-in-an-iges-file)
- [Sketch commands › Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces)
- [Sketch commands › Blend Curve in a sketch](../topics/sketch-commands.md#blend-curve-in-a-sketch)
- [Feature definitions › reference_faces, reference_edges › Names of a reference's curves](../topics/feature-definitions.md#names-of-a-references-curves)
- [Projections](../topics/projections.md)
- [Projections › Projecting a curved face](../topics/projections.md#projecting-a-curved-face)
- [Projections › Projected outlines and their offsets](../topics/projections.md#projected-outlines-and-their-offsets)
- [Projections › The face's outline in a sketch on a face](../topics/projections.md#the-faces-outline-in-a-sketch-on-a-face)
- [Projections › The face's outline as construction geometry](../topics/projections.md#the-faces-outline-as-construction-geometry)
- [Projections › Projecting another sketch's curves and points](../topics/projections.md#projecting-another-sketchs-curves-and-points)
- [Projections › Section curves in sketches](../topics/projections.md#section-curves-in-sketches)
- [Projections › Projecting an open edge of a surface body](../topics/projections.md#projecting-an-open-edge-of-a-surface-body)
- [Projections › Projected curves as construction geometry](../topics/projections.md#projected-curves-as-construction-geometry)
- [Projections › Projection Link of projected geometry, and what a projection reused](../topics/projections.md#projection-link-of-projected-geometry-and-what-a-projection-reused)
- [Projections › Project Again](../topics/projections.md#project-again)
- [Projections › Project Sketch Again](../topics/projections.md#project-sketch-again)
- [Projections › Project far from the sketch's origin](../topics/projections.md#project-far-from-the-sketchs-origin)
- [Geometry of other components](../topics/geometry-of-other-components.md)
