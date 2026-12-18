# `extend_surface`

The body keeps its id and its faces their names: each extended face stays one face; the faces are sewn again where they meet.

A feature definition of type `extend_surface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Surface modelling › extend_surface](../topics/surface-modelling.md#extend_surface).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F3.b0",
    "distance": 2,
    "mode": "natural",
    "openings": [
      {
        "faces": [
          "F3:side(c1)"
        ]
      }
    ],
    "type": "extend_surface"
  }
}
```

## In the reference

```json
{"type": "extend_surface", "body": "F3.b0", "openings": [{"faces": ["F3:side(c1)"]}],
 "distance": 2, "mode": "natural"}
```

The body keeps its id and its faces their names: each extended face stays one face; the faces are sewn again where they meet. A face is extended where it is bounded by its surface's parameter range only (four sides, no holes), and each edge must run along a side of that range (`unsupported: …` otherwise, except Natural past trimmed boundaries, below); a solid is refused. Extending a whole periodic surface onto itself fails. A planar face trimmed inside its plane (any outline, e.g. a wall cut at a slant) is extended past straight edges of any direction instead: the plane continued away from the face up to the line `distance` from each edge and parallel to it, joined to the face as one face (every mode alike); past a curved edge of such a face it takes the path past trimmed boundaries (below). A side is square to its edge where the neighbour cannot be continued: it turns back into the face (a reflex corner) or meets the end line at less than 15 degrees, or the strip's two sides would cross before the end line.

Past trimmed boundaries (GitHub mitcad/the rounded corners of an offset shell's outer rim): with `natural`, a curved face trimmed inside its surface's parameter range, or an edge that does not run along a side of that range, is no longer refused. The surface is continued as it runs (an analytic surface is itself, a B-spline or Bezier its end spans' polynomials carried on exactly, an offset surface the offset of its basis continued; a sphere stops at its poles, `unsupported: extend past where the face's surface ends`), and from each point of a picked edge a geodesic of the surface runs square to the edge for `distance`: the new end edge goes through their ends. The face keeps its other edges, so its trims elsewhere stay; the sides of a run of picked edges continue the face's neighbouring edges along the surface (square to the edge where the planar path's sides are square), and picked edges of one face that meet at a corner meet in a mitre (an inner corner, or one of less than 30 degrees, is `unsupported`). A planar face trimmed inside its plane takes this path past a curved edge, in every mode (the plane continues as itself). `tangent` and `curvature` keep the refusal for curved faces. Faces extended along their sides as before and faces extended this way are sewn together; where the far corners of two neighbouring faces' extensions lie apart by up to 0.01 mm (two surfaces tangent along their shared edge, each continued its own way), the sewing takes that gap.
