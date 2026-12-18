# `sketch.remove`

Removes points, curves, texts, constraints, dimensions, patterns and offsets, with what depends on them.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.remove", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `items` | array of string |  |  | yes | p<n>, c<n>, t<n>, k<n> |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |

## Example

```json
{
  "cmd": "sketch.remove",
  "items": [
    "c4",
    "k6"
  ],
  "sketch": "F1"
}
```

## Result

Notes: a point takes the curves that use it, a curve its points no other curve uses, except a point a projection made for itself (see A projection's own point stays); constraints and dimensions on removed entities go too; a curve or point a derived offset computes (a spline or ellipse chain's) is refused alone (`… follows offset k6; select all of the offset's curves to delete them together, or use Convert to Unlinked Sketch Geometry`), its source goes with the offset; all of a derived offset's curves (its results and round corners) picked, with or without their points, go with its record, so that nothing makes them again (see Deleting a derived offset's whole result); an offset (`k8`) removed leaves its curves as plain sketch geometry, no longer tied to its source (see `offsets` in the sketch definition); a pattern (`k5`) removed leaves its originals and copies where they are as plain sketch geometry (Free Pattern), and a pattern's copy removed leaves its instance out of the pattern (`skipped`, see `patterns` in the sketch definition); a projected point that a curve of the sketch's own uses (its end, its centre or another of its points) stays as an ordinary point of that curve, only its projection goes (see Deleting a projected point a curve uses)

## Refusals and errors

- a point takes the curves that use it, a curve its points no other curve uses, except a point a projection made for itself (see A projection's own point stays); constraints and dimensions on removed entities go too; a curve or point a derived offset computes (a spline or ellipse chain's) is refused alone (`… follows offset k6; select all of the offset's curves to delete them together, or use Convert to Unlinked Sketch Geometry`), its source goes with the offset; all of a derived offset's curves (its results and round corners) picked, with or without their points, go with its record, so that nothing makes them again (see Deleting a derived offset's whole result); an offset (`k8`) removed leaves its curves as plain sketch geometry, no longer tied to its source (see `offsets` in the sketch definition); a pattern (`k5`) removed leaves its originals and copies where they are as plain sketch geometry (Free Pattern), and a pattern's copy removed leaves its instance out of the pattern (`skipped`, see `patterns` in the sketch definition); a projected point that a curve of the sketch's own uses (its end, its centre or another of its points) stays as an ordinary point of that curve, only its projection goes (see Deleting a projected point a curve uses)

## Also described in

- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Sketch commands › Remove Point on a spline](../topics/sketch-commands.md#remove-point-on-a-spline)
- [Deleting a projected point a curve uses](../topics/deleting-a-projected-point-a-curve-uses.md)
- [Sketch offsets to both sides: Two Sides and Symmetric](../topics/sketch-offsets-to-both-sides-two-sides-and-symmetric.md)
- [A line's or an arc's midpoint as a constraint's point](../topics/a-lines-or-an-arcs-midpoint-as-a-constraints-point.md)
- [Projection Link of projected geometry, and what a projection reused](../topics/projection-link-of-projected-geometry-and-what-a-projection-reused.md)
- [A projection's own point stays](../topics/a-projections-own-point-stays.md)
- [Deleting a derived offset's whole result](../topics/deleting-a-derived-offsets-whole-result.md)
- [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md)
- [Copy and paste of sketch geometry](../topics/copy-and-paste-of-sketch-geometry.md)
- [Sketch blocks](../topics/sketch-blocks.md)
