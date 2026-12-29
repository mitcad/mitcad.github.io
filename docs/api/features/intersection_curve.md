# `intersection_curve`

`intersection_curve` makes a 3D curve from two inputs, `first` and `second`.

A feature definition of type `intersection_curve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › intersection_curve](../topics/feature-definitions.md#intersection_curve).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "first": {
      "chain": true,
      "curves": [
        "c1"
      ],
      "sketch": "F1"
    },
    "second": {
      "curves": [
        "c1"
      ],
      "sketch": "F2"
    },
    "type": "intersection_curve"
  }
}
```

## In the reference

`intersection_curve` makes a 3D curve from two inputs, `first` and `second`. Each is either a chain of sketch curves in the form of a sweep's path (`{"sketch", "curves", "chain"}`, [Paths](../topics/references-to-geometry.md#paths), of a planar or a [3D sketch](../topics/feature-definitions.md#3d-sketch-curves-as-paths); a chain that does not branch) or faces and bodies (`{"geometry": [...]}`, a list of `{"body", "face"}` and `{"body"}` references, or one plane by itself), or, to be projected onto faces or bodies, the whole curve of a curve feature (`{"feature": "F4"}`). The pair decides what the curve is:

| `first` and `second` | The curve |
|---|---|
| curves of two sketches | the 3D curve whose views along the two sketches' normals are the curves ([below](../topics/feature-definitions.md#two-sketches-curves)) |
| sketch curves or a curve feature's curve, and faces or bodies | the curves projected onto the faces or bodies, a Projected Curve ([below](../topics/feature-definitions.md#projected-curve-sketch-curves-projected-onto-faces)) |
| faces or bodies on both sides | where they meet ([below](../topics/feature-definitions.md#faces-and-bodies-that-meet)) |
| a plane and faces or bodies | where the plane cuts them ([below](../topics/feature-definitions.md#a-planes-section)) |

Its pieces are joined into a curve, in order, each running along it; the pieces are named `F5:curve1`, `F5:curve2`, ... in that order. A result in several separate runs is kept whole, and `keep` (a point `[x, y, z]`) keeps one of them ([Curves in several runs](../topics/curves-in-several-runs.md)). The curve is the feature's curve as every [curve feature's](../topics/curve-features.md): a path as `{"feature": "F5"}` (a sweep's path and guide rails, a pipe's path, a loft's centre line and rails, a path pattern's path, the path of a construction plane or point along a path), Project and Intersect take it, the `feature_curves` query lists it. It follows its inputs: an edit, a dimension or a parameter of a sketch, a moved plane or an edited body evaluates it again, and the features that take it with it.

- **Refusals** say why: the two chains of one sketch (`both chains are curves of Sketch1: take the second from another sketch, on a plane at an angle to the first`); a result that branches (`the curve branches at (x, y, z)`, each point where more than two pieces meet); each mode's own below.
- **Ribs and webs** grow from it when it lies in one plane: `"curves": {"feature": "F5"}` ([rib, web](../topics/feature-definitions.md#rib-web)); a curve that lies in no one plane is refused. A curve of faces and bodies has no sketch normal to orient the plane by.
- **Measured along its length.** A path pattern and the construction along a path measure it along its length (`CurveChain`): along its exact pieces, each piece's speed integrated (Gauss-Legendre between samples, within a B-spline's knot spans) and a length's parameter found by Newton's method on the same integral, so a point at a length or a fraction lies on the curve at that length to rounding (within 1e-6 mm on a curve of 1 m).
- **In another component.** The curve is in its component's coordinates, as sketches and construction geometry are: a feature of another component that names it without a link is refused (`… is in Motor; a feature of Frame cannot use it`). A construction plane, axis or point takes it through its `datum_links` (`{"F5": {"source": "O1", "target": "O2"}}`), and a sketch's projection through the occurrence that shows it (`sketch.project` with `occurrence`, and `context`): the curve is moved into the feature's coordinates by the placements at its point of the timeline and follows when the occurrences move.
- **Projected into a sketch.** `sketch.project` with `"source": {"feature": "F5"}` projects the curve along the sketch's normal, its ends with it; with `"section": true` the points where the sketch's plane crosses it instead. Linked (the default for Project and Intersect), the projection records the source `{"feature": "F5"}` and follows the curve; the curve comes before the sketch, in its component, or in another one through `occurrence` (and `context`) as another component's sketch geometry is (the projection records the `link`). It takes no `body`. The sketch's Project and Intersect pick it in the view, on its Browser row or on the timeline ("Intersection Curve").
- **The name.** A new Intersection Curve is `IntersectionCurve<n>`, a new Projected Curve `ProjectedCurve<n>` (`document.rs#name_base`); the type is `intersection_curve` for both.

#### Two sketches' curves

```json
{"type": "intersection_curve",
 "first": {"sketch": "F1", "curves": ["c1"], "chain": true},
 "second": {"sketch": "F2", "curves": ["c1"]}}
```

Each chain is swept along its own sketch's normal (a 3D sketch's: its support plane's normal), through the other chain's extent, and the curve is where the two surfaces cross. The two are curves of different sketches. Refused: sketches in parallel planes (`Sketch1 and Sketch2 lie in parallel planes: curves swept along the same normal cross in no curve`); no crossing (`the curves do not cross`).

#### Projected Curve: sketch curves projected onto faces

A chain of sketch curves (of a planar or a 3D sketch) or a curve feature's curve as one input and faces or bodies as the other make a Projected Curve, along one direction or, with `normal`, normal to the faces:

```json
{"type": "intersection_curve",
 "first": {"sketch": "F2", "curves": ["c1"], "chain": true},
 "second": {"geometry": [{"body": "F1.b0", "face": "F1:side0"}]},
 "direction": "z", "both_sides": false, "flip": true}
```

```json
{"type": "intersection_curve", "first": {"feature": "F4"},
 "second": {"geometry": [{"body": "F1.b0", "face": "F1:side0"}]},
 "normal": true}
```

- **The curves** are sketch curves in the form of a path, or `{"feature": "F4"}`: the whole curve of a [curve feature](../topics/curve-features.md) (a Blend Curve, a Composite Curve, a Curve on Face, another Projected Curve), in one run.
- **The curve along a direction.** The chain is swept along the direction, far enough to pass through the faces and bodies from every point of the curves (as a split's tool sweeps), into a surface, and the surface is sectioned with the faces picked, or with the whole body where a body is picked. The pieces are joined into a curve (`joined_curve`'s rules and tolerance), which runs from its end nearer to where the chain starts. Where the direction meets the faces twice (both sides of a cylinder) the curve has a run on each ([Curves in several runs](../topics/curves-in-several-runs.md)).
- **`direction`** (optional, a reference): an axis, a straight edge or a sketch line (its direction), or a plane or a planar face (its normal), resolved as Emboss's projection direction. Absent: the sketch's normal (a 3D sketch's support plane's); a curve feature's curve has none and needs a `direction`. A direction in a planar sketch's own plane is refused: "the projection direction lies in the sketch's plane".
- **`both_sides`** (default true): false sweeps only along the direction, from where the curves lie. **`flip`** (default false) reverses the direction. Both are written only when they differ from the default.
- **`normal`** (default false, written only when true): each point of the curves goes to the point of the faces and bodies nearest to it, along their normals, and not along one direction. The result follows the curves without the stretching a direction gives where a face turns away, runs as they do and is one curve in one run, within 1e-6 mm of the nearest points. It is in several pieces where it turns or changes its speed at once: over an edge between faces, at a corner of the curves. Over a sharp edge that stands out it runs along the edge while the curves are nearest to it. `direction`, `both_sides` and `flip` are refused with it.
- **Refusals**, in words, naming no face: a direction, one side or a flip on an intersection curve that is no projection (`a direction, one side only or a flip is taken only when sketch curves are projected onto faces or bodies`); a plane as the faces (`sketch curves are projected onto faces or bodies, not onto a plane: pick the faces or bodies to project onto`); curves that miss the faces (`projected along the direction, the curves do not meet the faces or bodies`, one way: `project the other way, or both ways`); a result that branches; a curve feature without a `direction` or `normal`, and one beside a sketch or another curve feature (`a curve feature's curve is only projected onto faces or bodies`). With `normal`: a point of the curves with no nearest point along the faces' normals (`it lies past the faces' edges, or in the middle of a round face`; 0.01 mm past an edge is taken), a nearest point that jumps from one place on the faces to another, curves that fold back over themselves, and curves that come to one point.
- **The app.** Solid › Create › Curves › Projected Curve (`solid.projected_curve`, after Intersection Curve; a repeat in the Surface tab's Curves group), app/COMMANDS.md "Projected Curve".

#### Faces and bodies that meet

`first` and `second` may each be faces, surface bodies or solid bodies:

```json
{"type": "intersection_curve", "first": {"geometry": [{"body": "F5.b0"}]},
 "second": {"geometry": [{"body": "F6.b0", "face": "F6:side0"}]}}
```

A whole body picked takes all its faces. Faces and bodies that do not meet are refused (`the faces or bodies do not meet: they have no curve in common`), as is a result that branches.

#### A plane's section

An input of faces and bodies may instead hold one origin plane, construction plane or fixed plane by itself: `{"geometry": ["F9"]}`, `{"geometry": ["xy"]}`. It follows the plane and the bodies. Refused: a plane beside faces or bodies in one input, both inputs planes (`both inputs are planes, which meet in a straight line: cut faces or bodies with the plane, or make a construction axis where two planes meet`), a construction feature that is no plane; at evaluation a plane that cuts nothing (`the plane does not cut the faces or bodies: they have no curve in common`). Sketch Intersect is the way to put a section into a sketch.
