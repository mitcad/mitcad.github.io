# `groove`

A band along a planar rim face: along its largest opening (an inner loop with no material over the face just inside it: the open end of a shelled body), or along its outer edge with `outside`.

A feature definition of type `groove` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Plastic part features › lip, groove](../topics/plastic-part-features.md#lip-groove).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `tangent` |  |  |  |  | the wall along the edge (`band_edge`) goes on from the face beside the edge (the body's other face there: a shelled body's inside wall along the opening, its outside wall along the outer edge) along… |
| `draft_angle` |  |  |  |  | the other wall (`band_side`) leans by it about the rim face's plane, narrowing a lip towards its top and a groove towards its bottom, so that a groove of a lip's draft takes the lip (with the gap);… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "lip", "body": "F17.b0", "face": "F18:offset_cap(F17:top)", "width": 1, "height": 2}
{"type": "groove", "body": "F20.b0", "face": "F21:offset_cap(F20:top)", "width": 1,
 "depth": 2, "gap": 0.1, "outside": true, "rule": "F2"}
```

## In the reference

```json
{"type": "lip", "body": "F17.b0", "face": "F18:offset_cap(F17:top)", "width": 1, "height": 2}
{"type": "groove", "body": "F20.b0", "face": "F21:offset_cap(F20:top)", "width": 1,
 "depth": 2, "gap": 0.1, "outside": true, "rule": "F2"}
```

A band along a planar rim face: along its largest opening (an inner loop with no material over the face just inside it: the open end of a shelled body), or along its outer edge with `outside`. A lip raises the band `width` into the face and `height` up. A groove cuts it `width + gap` into the face and `depth + gap` down, `gap` defaulting to the rule's clearance (else 0), the cutter reaching as far past the edge so that none of its walls lies on the body's. Corners stay sharp; lines and arcs stay lines and arcs. Faces: `band_side(<edge>)` along the offset into the face and `band_edge(<edge>)` along the face's edge they follow, `band_top` and `band_bottom`. Refused: a face that is not planar, one with no inner loop, one whose inner loops are the feet of features standing on it ("not an opening"), one with two openings alike in size (the second more than half the first's area), a band that does not fit.

Its two walls (left out, both rise along the face's normal as before):

```json
{"type": "lip", "body": "F34.b0", "face": "F37:offset_cap(F36:bottom)", "width": 1,
 "height": 2, "tangent": true, "draft_angle": "3 deg"}
{"type": "groove", "body": "F42.b0", "face": "F43:offset_cap(F42:top)", "width": 1,
 "depth": 2, "tangent": true, "side_draft": true, "rule": "F2"}
```

- `tangent`: the wall along the edge (`band_edge`) goes on from the face beside the edge (the body's other face there: a shelled body's inside wall along the opening, its outside wall along the outer edge) along that face's tangent, at right angles to the edge, instead of rising straight: a plane beside a plane, a cone beside a surface of revolution about the opening's axis, a ruled wall beside any other. A groove's cutter keeps its free side beyond that wall at every depth, so that it opens a groove through a wall that leans out or bulges below the rim. A lip that follows the face starts at the rim face (no overlap below it). Lines meet in mitred corners; at a sharp corner a curved edge's wall goes on along its end tangent.
- `draft_angle`: the other wall (`band_side`) leans by it about the rim face's plane, narrowing a lip towards its top and a groove towards its bottom, so that a groove of a lip's draft takes the lip (with the gap); `width` is measured at the rim face. `side_draft: true` without an angle takes the rule's draft (a lip names its rule in `rule` as a groove does).
- Refused in words, the rim face painted (and the face beside it where it is the cause): a draft that closes the lip before its top or the groove before its bottom, a band whose walls meet (a face beside it that leans into the band), a face beside the rim that runs along the rim face, a sharp corner where a curved edge's wall would have to be cut back, `side_draft` with neither an angle nor a rule.
