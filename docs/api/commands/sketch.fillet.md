# `sketch.fillet`

A tangent arc with a radius dimension at a corner, or at several corners.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.fillet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `radius` | number or string | mm or rad |  | yes | The radius: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `a` | string |  |  | no | A curve of the corner (c<n>) |
| `b` | string |  |  | no | The other curve |
| `curves` | array of string |  |  | no | Several corners: where two of these lines end together |
| `points` | array of string |  |  | no | Several corners: these corner points (p<n>) |

## Example

```json
{
  "a": "c1",
  "b": "c2",
  "cmd": "sketch.fillet",
  "radius": 3,
  "sketch": "F1"
}
```

## Result

Notes: a tangent arc with a radius dimension; the old corner stays as a point on both curves, a length dimension of either line becomes a distance to it, and its Midpoint, midpoint references and Equal length move to the line's full side between the kept corners; a conic or an elliptical arc is trimmed to its exact piece with Coincident and Tangent at the join; several corners: one arc each, one radius dimension and the others Equal to the first; one undo step `Fillet in <sketch>`; see [Sketch Fillet](../topics/sketch-commands.md#sketch-fillet)

## Also described in

- [Feature definitions › sketch › Patterns of a sketch](../topics/feature-definitions.md#patterns-of-a-sketch)
- [Feature definitions › sketch › Offsets of a sketch](../topics/feature-definitions.md#offsets-of-a-sketch)
- [Sketch commands › Trim, Extend and Break](../topics/sketch-commands.md#trim-extend-and-break)
- [Sketch commands › Sketch Fillet](../topics/sketch-commands.md#sketch-fillet)
- [Sketch commands › Sketch Fillet › Rounded rectangles and fillets of several corners](../topics/sketch-commands.md#rounded-rectangles-and-fillets-of-several-corners)
- [Sketch commands › Sketch Fillet › Fillets at corners of arcs](../topics/sketch-commands.md#fillets-at-corners-of-arcs)
- [Sketch commands › Sketch Fillet › Sketch Fillet at elliptical arcs](../topics/sketch-commands.md#sketch-fillet-at-elliptical-arcs)
- [Sketch commands › Sketch Chamfer › Sketch Chamfer at several corners at once](../topics/sketch-commands.md#sketch-chamfer-at-several-corners-at-once)
- [Sketch commands › Sketch Chamfer and Fillet keep midpoints and equal lengths](../topics/sketch-commands.md#sketch-chamfer-and-fillet-keep-midpoints-and-equal-lengths)
- [Sketch commands › Sketch offsets › Deleting a derived offset's whole result](../topics/sketch-commands.md#deleting-a-derived-offsets-whole-result)
- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
- [Sketch Fillet on a mirrored arc](../topics/sketch-fillet-on-a-mirrored-arc.md)
