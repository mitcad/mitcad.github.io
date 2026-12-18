# `curve_on_face`

Each makes a 3D curve, the feature's curve (one piece `F5:curve1`): `makes_curve`, so it is a path as `{"feature": "F5"}` (Sweep and Surface Sweep paths, Loft and Surface Loft rails, Pipe, Pattern on…

A feature definition of type `curve_on_face` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Curves on faces, offset curves and plane sections](../topics/curves-on-faces-offset-curves-and-plane-sections.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `points` |  |  |  |  | 2 to 200 points in order, in the coordinates of the face's body (where the view's clicks give them: the linked component's for a linked face); none twice in a row, all finite. |
| `source` | value | mm |  |  | a path (paths: edges of a body, sketch curves, a curve feature's curve, a 3D sketch's curves), lying on the face within 0.01 mm (the import's geometric tolerance). |
| `face` |  |  |  |  | the face the distance is measured along. |
| `distance` |  |  |  |  | (a length, a value or a parameter): positive to the left of the source's direction seen from outside the face (the face's normal out of the body crossed with the source's tangent), negative to the right; not zero. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "face": {
      "body": "F1.b0",
      "face": "F1:side0"
    },
    "points": [
      [
        7.0710678118654755,
        -7.0710678118654755,
        15
      ],
      [
        10,
        0,
        15
      ],
      [
        7.0710678118654755,
        7.0710678118654755,
        15
      ]
    ],
    "type": "curve_on_face"
  }
}
```

## In the reference

Each makes a 3D curve, the feature's curve (one piece `F5:curve1`): `makes_curve`, so it is a path as `{"feature": "F5"}` (Sweep and Surface Sweep paths, Loft and Surface Loft rails, Pipe, Pattern on Path), the `feature_curves` query lists it, Project and Intersect take it, the preview's report carries its `curve`, and the Browser files it in the Construction folder. Neither keeps a stored result: the curve is made again.

**`curve_on_face`**: a free curve through fit points on one face (or on several faces meeting at edges, `faces`: "Curve on Face across several faces").

```json
{"type": "curve_on_face", "face": {"body": "F1.b0", "face": "F1:side0"},
 "points": [[7.0710678118654755, -7.0710678118654755, 15], [10, 0, 15], [7.0710678118654755, 7.0710678118654755, 15]]}
```

- The body is read in its component and moved, with the points, into the feature's coordinates by the placements at its point of the timeline; only the face's body may be linked. Copy, Move to Component, Save as Component, Reparent and Replace Component carry the link as they carry an Isoparametric Curve's.
- `points`: 2 to 200 points in order, in the coordinates of the face's body (where the view's clicks give them: the linked component's for a linked face); none twice in a row, all finite. Reorient Design turns them with the design (with the linked component for a linked face).
- The kernel takes each point to the face's point nearest to it and lays a spline through them in the face's own surface parameters (chord-length spaced, continuous across a periodic surface's seam), so the curve lies on the surface all along; the 3D curve is a B-spline within 1e-6 mm of it. A face of several pieces takes the piece nearest to the first point.
- Refusals in words: fewer than two points (`a curve on a face needs at least two points on the face`), two points at one place, a reference that is no face; at evaluation, a curve that runs outside the face between two points (`the curve leaves the face between its points: it would cross a hole or the face's boundary; move or add points so that it stays on the face`, placed on the face).

**`offset_curve`**: a curve at a distance from a source, measured along a face.

```json
{"type": "offset_curve", "source": {"feature": "F6"},
 "face": {"body": "F1.b0", "face": "F1:side0"}, "distance": "d", "flip": true}
```

- `source`: a path (paths: edges of a body, sketch curves, a curve feature's curve, a 3D sketch's curves), lying on the face within 0.01 mm (the import's geometric tolerance).
- `face`: the face the distance is measured along.
- `distance` (a length, a value or a parameter): positive to the left of the source's direction seen from outside the face (the face's normal out of the body crossed with the source's tangent), negative to the right; not zero. `flip` (left out when false) takes the other side.
- The kernel offsets the source in smooth runs, split where it turns at a corner (more than half a degree where two of its curves meet; a closed source with corners starts at one). Along each run it starts from places at most 0.5 mm apart (64 to 2000 of them), goes from each across the face square to the source for the distance in steps of at most 0.05 mm, each step turned into the surface's tangent plane (a geodesic within the steps' accuracy, by the midpoint rule), and fits one spline in the face's surface parameters through the places reached. Each piece is a B-spline within 1e-6 mm of the surface, and the feature's curve is the pieces in order, `F5:curve1`, `F5:curve2`, … (one piece for a smooth source), one path.
- Refusals in words, at evaluation: a source off the face (`the offset curve's source does not lie on the face: pick a curve or an edge on it`), an offset that runs off the face or into a hole (`the offset runs off the face: the face cannot hold the curve at that distance on that side`), one that folds over itself where the source bends more tightly than the distance, and runs whose offsets never cross at a corner (`the offset's sides meet nowhere at a corner of the source: its parts there are too short for the distance`).

**Plane sections in `intersection_curve`.** An input of faces and bodies (`{"geometry": [...]}`) may instead hold one origin plane, construction plane or fixed plane by itself: `{"geometry": ["F9"]}`, `{"geometry": ["xy"]}`. It follows the plane and the bodies. Refused: a plane beside faces or bodies in one input, both inputs planes (`both inputs are planes, which meet in a straight line: …`), a construction feature that is no plane; at evaluation a plane that cuts nothing (`the plane does not cut the faces or bodies: they have no curve in common`). Sketch Intersect stays the way to put a section into a sketch.
