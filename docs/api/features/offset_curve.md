# `offset_curve`

`offset_curve` makes a curve at a distance from a source, measured along a face:

A feature definition of type `offset_curve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › offset_curve](../topics/feature-definitions.md#offset_curve).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `source` | value | mm |  |  | a path ([Paths](../topics/references-to-geometry.md#paths): edges of a body, sketch curves, a curve feature's curve, a 3D sketch's curves), lying on the face within 0.01 mm (the import's geometric tolerance). |
| `face` |  |  |  |  | the face the distance is measured along. |
| `distance` |  |  |  |  | (a length, a value or a parameter): positive to the left of the source's direction seen from outside the face (the face's normal out of the body crossed with the source's tangent), negative to the right; not zero. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "distance": "d",
    "face": {
      "body": "F1.b0",
      "face": "F1:side0"
    },
    "flip": true,
    "source": {
      "feature": "F6"
    },
    "type": "offset_curve"
  }
}
```

## In the reference

`offset_curve` makes a curve at a distance from a source, measured along a face:

```json
{"type": "offset_curve", "source": {"feature": "F6"},
 "face": {"body": "F1.b0", "face": "F1:side0"}, "distance": "d", "flip": true}
```

- `source`: a path ([Paths](../topics/references-to-geometry.md#paths): edges of a body, sketch curves, a curve feature's curve, a 3D sketch's curves), lying on the face within 0.01 mm (the import's geometric tolerance).
- `face`: the face the distance is measured along.
- `distance` (a length, a value or a parameter): positive to the left of the source's direction seen from outside the face (the face's normal out of the body crossed with the source's tangent), negative to the right; not zero. `flip` (left out when false) takes the other side.

The kernel offsets the source in smooth runs, split where it turns at a corner (more than half a degree where two of its curves meet; a closed source with corners starts at one). Along each run it starts from places at most 0.5 mm apart (64 to 2000 of them), goes from each across the face square to the source for the distance in steps of at most 0.05 mm, each step turned into the surface's tangent plane (a geodesic within the steps' accuracy, by the midpoint rule), and fits one spline in the face's surface parameters through the places reached. At a corner the runs' offsets are cut where they cross when the source turns towards the offset's side, and joined by the corner's own offset, an arc at the distance round the corner (places at most five degrees apart), when it turns away; a closed source closes the same way. Each piece is a B-spline within 1e-6 mm of the surface, and the feature's curve is the pieces in order, `F5:curve1`, `F5:curve2`, … (one piece for a smooth source), one path. It is a [curve feature](../topics/curve-features.md).

Refusals in words, at evaluation: a source off the face (`the offset curve's source does not lie on the face: pick a curve or an edge on it`), an offset that runs off the face or into a hole (`the offset runs off the face: the face cannot hold the curve at that distance on that side`), one that folds over itself where the source bends more tightly than the distance, and runs whose offsets never cross at a corner (`the offset's sides meet nowhere at a corner of the source: its parts there are too short for the distance`).
