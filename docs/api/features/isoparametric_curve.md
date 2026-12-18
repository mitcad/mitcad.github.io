# `isoparametric_curve`

`isoparametric_curve` makes the curves of a face along which one of its surface's two parameters keeps one value, as 3D curves that follow the face when it changes:

A feature definition of type `isoparametric_curve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Isoparametric Curve](../topics/isoparametric-curve.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `face` |  |  |  |  | a face of a body (`{"body", "face"}`); another reference is refused (`… a face`). |
| `direction` |  |  |  | no | (optional): `u` (the default, left out when saved) holds the surface's u parameter, so the curve runs along v (on a cylinder a line along its axis); `v` holds v (on a cylinder a circle about its axis). |
| `links` |  |  |  | no | (optional): the face's body when it is another component's, `{"<body>": {"source": <occurrence path the face was picked at>, "target": <path the feature's component is seen at>}}` (an empty path, the… |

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
    "position": 0.25,
    "type": "isoparametric_curve"
  }
}
```

## In the reference

`isoparametric_curve` makes the curves of a face along which one of its surface's two parameters keeps one value, as 3D curves that follow the face when it changes:

```json
{"type": "isoparametric_curve", "face": {"body": "F1.b0", "face": "F1:side0"},
 "position": 0.25}
```

- `face`: a face of a body (`{"body", "face"}`); another reference is refused (`… a face`).
- `direction` (optional): `u` (the default, left out when saved) holds the surface's u parameter, so the curve runs along v (on a cylinder a line along its axis); `v` holds v (on a cylinder a circle about its axis).
- Exactly one of (`an isoparametric curve needs one of a position, a point or a count` otherwise):
  - `position` (a value, 0 to 1): the one curve at that fraction of the face's range of the held parameter, 0 at its least; outside 0 to 1 is refused (`the isoparametric curve's position must lie from 0 to 1 across the face`);
  - `point` (`[x, y, z]` in the coordinates of the face's body: the feature's component's, or with a link the linked component's, where the view's click on the face gives it): the one curve through the face's point nearest to it, found again on each recompute, so it stays on the face when the face moves;
  - `count` (a value, a whole number from 1 to 100): that many curves evenly spaced across the face, at 1 / (n + 1), 2 / (n + 1), ..., n / (n + 1) of the range (none on the face's edges).
- `links` (optional): the face's body when it is another component's, `{"<body>": {"source": <occurrence path the face was picked at>, "target": <path the feature's component is seen at>}}` (an empty path, the root, left out), as a construction point's `links` ([Geometry of other components](../topics/geometry-of-other-components.md)). The body is read in its component and moved into the feature's coordinates by the placements at the feature's point of the timeline, and so is `point`: the curve runs through the clicked place wherever either occurrence puts the face, and follows it when an occurrence moves. A position and a count are fractions of the face's own range and need no move. Without the link a face of another component's body fails the curve (`… belongs to …; a feature works on the bodies of its own component`); a link for another body than the face's is refused (`the isoparametric curve links a body that is not the one of its face`). Moving and copying features and occurrences carries the links as a sweep's `body_links`; Save Component as Design freezes a linked body outside into a hidden copy in the curve's coordinates and moves `point` there with it.
- Reorient Design turns `point` with the coordinates it is in (the face's body's component; not a component linked from another file, which does not turn), so the curve still runs through the same place on the turned face.

The geometry kernel takes the face's surface's own iso curve at that parameter (an exact line or circle on a cylinder, the face's own B-spline on a B-spline face, other curves as B-splines within 1e-6 mm) and cuts it to the face: where its parameter line meets the face's boundary, keeping the pieces whose middles lie on the face, so a hole or a notch cuts a curve into pieces. A face split into pieces under one name spans the range of all of them. A curve that runs nowhere on the face is refused (`the isoparametric curve there runs nowhere on the face`, the face painted).

The pieces of all the curves, in order, are the feature's curve (`F5:curve1`, `F5:curve2`, ...), as an [Intersection Curve](../topics/intersection-curve.md)'s and a Helix Curve's are: the `feature_curves` query lists it and the view draws it in the Construction folder with a light bulb, Project and Intersect take its pieces, and one curve in one piece is a path as `{"feature": "F5"}`. Curves that do not join are drawn apart: the `feature_curves` query, and the preview report's `curve`, give besides `points` (all pieces as one polyline) `polylines`, one polyline for each run of pieces that join, when there is more than one.
