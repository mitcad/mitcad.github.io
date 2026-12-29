# `sketch.remove`

Removes points, curves, texts, constraints, dimensions, patterns and offsets, with what depends on them.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.remove", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `items` | array of string |  |  | yes | p<n>, c<n>, t<n>, k<n> |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |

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

Notes: a point takes the curves that use it, a curve its points no other curve uses, except a point a projection made for itself ([A projection's own point stays](../topics/sketch-commands.md#a-projections-own-point-stays)); constraints and dimensions on removed entities go too; a curve or point a derived offset computes (a spline or ellipse chain's) is refused alone (`… follows offset k6; select all of the offset's curves to delete them together, or use Convert to Unlinked Sketch Geometry`), its source goes with the offset; all of a derived offset's curves (its results and round corners) picked, with or without their points, go with its record, so that nothing makes them again ([Deleting a derived offset's whole result](../topics/sketch-commands.md#deleting-a-derived-offsets-whole-result)); an offset (`k8`) removed leaves its curves as plain sketch geometry, not tied to its source (see `offsets` in [the sketch definition](../topics/feature-definitions.md#sketch)); a pattern (`k5`) removed leaves its originals and copies where they are as plain sketch geometry (Free Pattern), and a pattern's copy removed leaves its instance out of the pattern (`skipped`, see `patterns` in [the sketch definition](../topics/feature-definitions.md#sketch)); a projected point that a curve of the sketch's own uses (its end, its centre or another of its points) stays as an ordinary point of that curve, only its projection goes ([Deleting a projected point a curve uses](../topics/projections.md#deleting-a-projected-point-a-curve-uses))

## Refusals and errors

- a point takes the curves that use it, a curve its points no other curve uses, except a point a projection made for itself ([A projection's own point stays](../topics/sketch-commands.md#a-projections-own-point-stays)); constraints and dimensions on removed entities go too; a curve or point a derived offset computes (a spline or ellipse chain's) is refused alone (`… follows offset k6; select all of the offset's curves to delete them together, or use Convert to Unlinked Sketch Geometry`), its source goes with the offset; all of a derived offset's curves (its results and round corners) picked, with or without their points, go with its record, so that nothing makes them again ([Deleting a derived offset's whole result](../topics/sketch-commands.md#deleting-a-derived-offsets-whole-result)); an offset (`k8`) removed leaves its curves as plain sketch geometry, not tied to its source (see `offsets` in [the sketch definition](../topics/feature-definitions.md#sketch)); a pattern (`k5`) removed leaves its originals and copies where they are as plain sketch geometry (Free Pattern), and a pattern's copy removed leaves its instance out of the pattern (`skipped`, see `patterns` in [the sketch definition](../topics/feature-definitions.md#sketch)); a projected point that a curve of the sketch's own uses (its end, its centre or another of its points) stays as an ordinary point of that curve, only its projection goes ([Deleting a projected point a curve uses](../topics/projections.md#deleting-a-projected-point-a-curve-uses))

## Also described in

- [Feature definitions › sketch › Patterns of a sketch](../topics/feature-definitions.md#patterns-of-a-sketch)
- [Feature definitions › sketch › Offsets of a sketch](../topics/feature-definitions.md#offsets-of-a-sketch)
- [Sketch commands › Remove Point on a spline](../topics/sketch-commands.md#remove-point-on-a-spline)
- [Sketch commands › Copy and paste of sketch geometry](../topics/sketch-commands.md#copy-and-paste-of-sketch-geometry)
- [Sketch commands › Sketch offsets › Sketch offsets to both sides](../topics/sketch-commands.md#sketch-offsets-to-both-sides)
- [Sketch commands › Sketch offsets › One sketch dimension label per offset distance](../topics/sketch-commands.md#one-sketch-dimension-label-per-offset-distance)
- [Sketch commands › Sketch offsets › Deleting a derived offset's whole result](../topics/sketch-commands.md#deleting-a-derived-offsets-whole-result)
- [Sketch commands › A projection's own point stays](../topics/sketch-commands.md#a-projections-own-point-stays)
- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
- [Projections › Deleting a projected point a curve uses](../topics/projections.md#deleting-a-projected-point-a-curve-uses)
- [Projections › Projection Link of projected geometry, and what a projection reused](../topics/projections.md#projection-link-of-projected-geometry-and-what-a-projection-reused)
- [Kinds of sketch constraints › A line's or an arc's midpoint as a constraint's point](../topics/kinds-of-sketch-constraints.md#a-lines-or-an-arcs-midpoint-as-a-constraints-point)
- [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md)
