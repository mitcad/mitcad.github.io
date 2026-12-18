# `sketch.project`

Projects edges, faces, vertices or another sketch's geometry into the sketch as fixed reference entities.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.project", …}`.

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

## Also described in

- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Commands › Visibility and display](../topics/commands.md#visibility-and-display)
- [Sketch commands › Project Again](../topics/sketch-commands.md#project-again)
- [Sketch commands › The face's outline in a sketch on a face](../topics/sketch-commands.md#the-faces-outline-in-a-sketch-on-a-face)
- [Sketch commands › Projected outlines and their offsets](../topics/sketch-commands.md#projected-outlines-and-their-offsets)
- [Sketch commands › Projecting a curved face](../topics/sketch-commands.md#projecting-a-curved-face)
- [Sketch commands › Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces)
- [The face's outline as construction geometry](../topics/the-faces-outline-as-construction-geometry.md)
- [Reference Geometry: curves picked, a lone body's STEP part](../topics/reference-geometry-curves-picked-a-lone-bodys-step-part.md)
- [Construction planes, axes and points as sketch references](../topics/construction-planes-axes-and-points-as-sketch-references.md)
- [Project far from the sketch's origin](../topics/project-far-from-the-sketchs-origin.md)
- [Assembly projections and Freeze Projection](../topics/assembly-projections-and-freeze-projection.md)
- [Assembly projections: vertices, names by geometry, cycles through other designs](../topics/assembly-projections-vertices-names-by-geometry-cycles-through-other-designs.md)
- [A 3D Equation Curve through a Move or a projection, and a Pipe wider than its near pass](../topics/a-3d-equation-curve-through-a-move-or-a-projection-and-a-pipe-wider-than-its-near-pass.md)
- [Designs without bodies linked for their sketches and construction geometry](../topics/designs-without-bodies-linked-for-their-sketches-and-construction-geometry.md)
- [Positions of an assembly](../topics/positions-of-an-assembly.md)
- [A sketch's curves in an IGES file](../topics/a-sketchs-curves-in-an-iges-file.md)
- [Projection Link of projected geometry, and what a projection reused](../topics/projection-link-of-projected-geometry-and-what-a-projection-reused.md)
- [`keep_source` for a pick of the assembly edited in place](../topics/keep_source-for-a-pick-of-the-assembly-edited-in-place.md)
- [Project and Blend Curve take open edges of surface bodies](../topics/project-and-blend-curve-take-open-edges-of-surface-bodies.md)
