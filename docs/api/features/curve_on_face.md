# `curve_on_face`

`curve_on_face` makes a free curve through fit points on one face, or on several faces of one body that meet at edges, as one curve:

A feature definition of type `curve_on_face` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › curve_on_face](../topics/feature-definitions.md#curve_on_face).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `face` |  |  |  |  | a face of a body of the feature's component, or of another component's body by `links`. |
| `faces` |  |  |  | no | (optional): the further faces after `face`, faces of the same body, each chosen once (Curve on Face across several faces); left out for a curve on one… |
| `points` |  |  |  |  | 2 to 200 points in order, in the coordinates of the face's body (where the view's clicks give them: the linked component's for a linked face); none twice in a row, all finite. |
| `start`, `end` |  |  |  | no | (optional): what each end is held at ([Curve on Face's held ends](../topics/feature-definitions.md#curve-on-faces-held-ends)); left out when free. |
| `links` |  |  |  | no | (optional, by body): `{"F7.b0": {"source": "O1"}}`, a body of another component linked from the occurrence it was picked at, as an Isoparametric Curve's face: the face's body, and the body of the… |
| `datum_links` |  |  |  | no | (optional, by feature, as a construction point's): the sketch, 3D sketch, construction point, curve feature or derived part (its mount frame, `{"mount": "F7:mount(end_b)"}`) an end meets, in another… |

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

`curve_on_face` makes a free curve through fit points on one face, or on several faces of one body that meet at edges, as one curve:

```json
{"type": "curve_on_face", "face": {"body": "F1.b0", "face": "F1:side0"},
 "points": [[7.0710678118654755, -7.0710678118654755, 15], [10, 0, 15], [7.0710678118654755, 7.0710678118654755, 15]]}
```

- `face`: a face of a body of the feature's component, or of another component's body by `links`.
- `faces` (optional): the further faces after `face`, faces of the same body, each chosen once ([Curve on Face across several faces](../topics/feature-definitions.md#curve-on-face-across-several-faces)); left out for a curve on one face.
- `points`: 2 to 200 points in order, in the coordinates of the face's body (where the view's clicks give them: the linked component's for a linked face); none twice in a row, all finite. Reorient Design turns them with the design (with the linked component for a linked face).
- `start`, `end` (optional): what each end is held at ([Curve on Face's held ends](../topics/feature-definitions.md#curve-on-faces-held-ends)); left out when free.
- `links` (optional, by body): `{"F7.b0": {"source": "O1"}}`, a body of another component linked from the occurrence it was picked at, as an Isoparametric Curve's face: the face's body, and the body of the edges (`{"body", "edges"}`) or of the vertex an end meets. The body is read in its component and moved, with the points, into the feature's coordinates by the placements at its point of the timeline. A `links` body that is neither the face's nor that of an edge or a vertex an end meets is refused (`the curve on a face links a body that is not the one of its face or of an edge or a vertex its ends meet`).
- `datum_links` (optional, by feature, as a construction point's): the sketch, 3D sketch, construction point, curve feature or derived part (its mount frame, `{"mount": "F7:mount(end_b)"}`) an end meets, in another component ([Curve on Face's ends at other components' curves](../topics/feature-definitions.md#curve-on-faces-ends-at-other-components-curves)).
- Each link is `{"source": <occurrence path>, "target": <where the curve's component is seen>}`, the root's empty path left out. `faces`, `start`, `end`, `links` and `datum_links` are left out when empty, so a curve without them reads and writes as a plain curve on one face.

The kernel takes each point to the face's point nearest to it and lays a spline through them in the face's own surface parameters (chord-length spaced, continuous across a periodic surface's seam), so the curve lies on the surface all along; the 3D curve is a B-spline within 1e-6 mm of it, `F5:curve1`. A face of several pieces takes the piece nearest to the first point. It is a [curve feature](../topics/curve-features.md): a path for Sweep and Surface Sweep paths, Loft and Surface Loft rails, Pipe, Pattern on Path.

Refusals in words: fewer than two points (`a curve on a face needs at least two points on the face`), two points at one place, a reference that is no face; at evaluation, a curve that runs outside the face between two points (`the curve leaves the face between its points: it would cross a hole or the face's boundary; move or add points so that it stays on the face`, placed on the face).

#### Curve on Face's held ends

```json
{"type": "curve_on_face", "face": {"body": "F2.b0", "face": "F2:end(...)"},
 "points": [[20, 10, 20], [35, 30, 20], [50, 30, 20]],
 "start": {"condition": "tangent", "curve": {"feature": "F3"}},
 "end": {"condition": "coincident", "point": {"sketch": "F4", "point": "p1"}}}
```

`start` and `end` each hold:

- `condition`: `free` (the default: the fit alone), `coincident` (G0: the end at what it meets), `tangent` (G1: also on along the other curve's direction there) or `curvature` (G2: also with its curvature there), as Blend Curve names them.
- `curve`: what the end meets, a path as an Offset Curve's source (sketch curves, edges of a body, a curve feature's `{"feature": "F3"}`, a 3D sketch's `{"spatial_sketch", "curves"}`), at one of its ends: `end` (`start` or `end`, along the path's own direction), left out the one nearer the curve's own end point (its first point for `start`, its last for `end`).
- `point`: Coincident only, instead of `curve`: a point reference (a sketch or 3D sketch point, a vertex, a construction point).
- `run` (optional, with a curve feature as `curve` and with `end`): the run that `end` is an end of, of a curve in several runs apart ([One run of a curve in several, as an end](../topics/curves-in-several-runs.md#one-run-of-a-curve-in-several-as-an-end)).
- `flip`: Tangent and Curvature, the other way along the direction.

Refused by the definition's check, in words: a free end with a curve, a point, `end` or `flip`; a coincident end with neither or both of `curve` and `point`, or with `flip`; a tangent or curvature end without `curve` or with `point`; `end` without `curve`. The ends' curves and points are the feature's references; they are read in the feature's own component, or in another one by the feature's links.

At each recompute what an end meets is read again (the curve follows it), and the end's fit point (still stored, the hint for the nearer end) is replaced by its place: the other curve's end, or the point.

- A held end's place must lie within 0.01 mm of the face (the import's geometric tolerance); else `the curve's start is held at a point off the face: …` (or end), with the face and the place painted.
- Tangent: the direction (the other curve's outward direction at its end leaving the start; taken back arriving at the end; flipped with `flip`) is carried into the face's tangent plane and taken as the first derivative of unit length (the parameters are chord-length spaced); within half a degree of the face's normal it is refused: `the direction the curve's start takes stands square to the face: …`.
- Curvature: also the second derivative whose part in the tangent plane across the direction is the other curve's curvature vector's (the geodesic curvature); the part along the normal is the face's own bend in that direction, as on any curve on it, so on the same face the whole curvature vectors meet.
- Held at points only, the fit is the free curve's.
- The free curve's refusals hold: a curve that leaves the face between its points, two points at one place.

**In the preview.** A preview (`add_feature` or `edit_feature`) of a `curve_on_face` with a held end reports where its curve starts or ends there, at what holds it, under `curve_on_face`, in the feature's component's coordinates (as the preview's `curve`):

```json
{"curve_on_face": {"start": [12.0, 8.0, 20.0]}}
```

`start` is given when `start` is held (Coincident, Tangent or Curvature), `end` when `end` is; a free end is left out, and a curve with both ends free, or a preview that failed, reports no `curve_on_face`. A held end's fit point only picks the target's nearer end (the model replaces it by that end), so the panel marks the held end here rather than at that point.

#### Curve on Face's ends at other components' curves

What a held end meets (its `curve` or `point`) may be in another component than the curve's. It is linked as the face of another component's body is, through the occurrence it was picked at:

```json
{"type": "curve_on_face", "face": {"body": "F2.b0", "face": "F2:end(...)"},
 "points": [[20, 10, 20], [40, 30, 20]],
 "start": {"condition": "tangent", "curve": {"spatial_sketch": "F1", "curves": ["c3"]}},
 "datum_links": {"F1": {"source": "O1"}}}
```

- `links`: the body of the edges or of the vertex an end meets, read in its component and moved into the curve's coordinates.
- `datum_links`: the sketch, 3D sketch, construction point or curve feature (`{"feature": "F3"}`) whose curve or point an end meets; a joint origin's point is its origin. Its curves and points are moved into the curve's coordinates by the link's placements (a sketch's or 3D sketch's pieces moved whole, a curve feature's as a linked Intersection Curve's; a sketch point, a construction point and a derived part's mount frame, linked by the part, as a construction feature's datum references).

At each recompute the link's placements are read again, so the end follows the other component's curve when that curve changes and when its occurrence moves or turns (the place, the direction and the curvature vector moved together); the nearer end of the curve is chosen in the curve's coordinates. Without the link a sketch or curve feature of another component is refused (`… is in Rail; a feature of Root cannot use it`), and a body of another component fails the curve.

Refused by the definition's check: a `datum_links` feature no end meets (`the curve on a face links F7, which none of its ends meets`). The document's component check takes `datum_links` as a construction feature's: the link must lead to the feature's component.

The links are carried wherever links are: copy and paste and patterns of components (the datum links mapped as a construction point's), Move to Component and reparenting, Replace Component's picks (the feature map `datum_links`), the occurrence and policy lists, the Browser's geometry links, and Save Component as Design: a body outside is frozen as the face's is; an end at a sketch, construction point or curve feature outside is let go, free at its fit point (listed as a cut reference), and replacing a component by a link is refused while an end meets a sketch or curve in it, as for a construction feature.

#### Curve on Face across several faces

A `curve_on_face` may run over several faces of one body that meet at edges (the flat top of a part and the rounded ends beside it), as one curve:

```json
{"type": "curve_on_face", "face": {"body": "F2.b0", "face": "F2:end(r{c1})"},
 "faces": [{"body": "F2.b0", "face": "F2:side(c1)"}],
 "points": [[30, 20, 20], [30, 5, 20], [30, 0, 10]]}
```

- `links`, the points' coordinates and their carrying go by the faces' one body, as for one face.
- The kernel takes each point to the chosen face nearest to it (on a tie, the face of the point before) and to that face's nearest point. Points of one face in a row are a run; between two runs the curve crosses an edge the two faces share, where the edge comes nearest a provisional spline through all the points (chord-length spaced), between the run's last point and the next run's first (a point within 0.01 mm of that place is taken as the crossing). There the curve runs as that spline does: its direction and curvature are laid into the faces' tangent planes (the two faces' views averaged, carried over the edge as the faces would unfold about it). Each run is fitted in its face's surface parameters with those ends held Curvature (the held-end fit above), the curve's own Start and End held on the first and the last point's faces, and the pieces are joined into the one 3D B-spline `F5:curve1`, a path for Sweep, Loft rails, Pipe and Project.
- At each crossing the pieces have one place, one direction and the same curvature along the faces (the geodesic curvature); across the faces each bends as its own face does, so on faces that meet smoothly and bend alike (coplanar faces) the curve is smooth to curvature, and over a sharp edge it folds, keeping its direction's part along the edge.
- Refusals in words: `the faces of a curve on several faces must all be faces of one body: …`, `a face of the curve on several faces is chosen twice: …` (the definition's check); at evaluation, with the faces painted, `the faces of a curve on faces must meet at edges: pick faces that join one another, each sharing an edge with another of them`, `two points of the curve, one after the other, lie on faces that do not meet at an edge: add a point on each face the curve crosses between them`, and the one face's refusals (a curve that leaves the face between its points, held ends off the face).

#### Curve on Face carried through copies, moves, saves and replacements

`face`, every entry of `faces`, the links and the points go through the edits of the design together, so the curve keeps lying on its faces and a Sweep, Loft or Pipe along it still builds:

- **Copy and Paste New** of the component holding the body and the curve: `face` and every entry of `faces` name the copy's body and its faces (Copy maps every reference of the definition); of a component whose curve reads another component's body through `links`: the faces stay that body's, seen from the copy's occurrence.
- **Move Features into a Component** (`move_to_component`, a new component or an existing one placed the same way): the faces keep their names; a body moved along stays the curve's own, a linked one is seen from the new component. An existing destination placed differently is refused, saying that the curve cannot keep its geometry between placements.
- **Save Component as Design**: a body inside the saved component is kept; a body outside is frozen into the new design as a hidden copy (`{"kind": "body", "frozen": true, …}`), and `face` and every entry of `faces` name that copy and its faces, without a link.
- **Reparent** (`reparent_occurrence`) of the body's or of the curve's occurrence: the link takes the new paths; the faces are unchanged.
- **Replace Component** of the linked body's component: `face` and every entry of `faces` name the replacement's matching faces, by the same link.
- **Reorient Design**: the points turn with the faces' body; the faces are unchanged.
