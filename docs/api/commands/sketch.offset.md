# `sketch.offset`

Offsets a chain of joined curves, or a closed curve, to its right (a closed curve: positive is out).

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.offset", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` | array of string |  |  | yes | The chain (c<n>) |
| `distance` | number or string | mm or rad |  | yes | The distance: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `constrained` | boolean |  | `true` | no | Constrain to Source: the curves stay an offset of the source; false: the same curves as plain, freely editable sketch geometry, without the offset's record, dimensions, helpers or tangents; with drawing_sketch give false, the only value taken there |
| `construction` | boolean |  | `false` | no | Geometry Type: the curves made are construction geometry, which bounds no profile |
| `corners` | one of `sharp`, `round` |  | `sharp` | no | The outer corners |
| `direction` | one of `one_side`, `two_sides`, `symmetric` |  | `one_side` | no | two_sides: a second offset on the other side by distance2; symmetric: by the same distance |
| `distance2` | number or string | mm or rad |  | no | two_sides: the other side's distance, above zero: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `keep_construction` | boolean |  | `false` | no | Maintain Source Construction Mode: each copy takes its source curve's construction flag; off: every copy is an ordinary curve |

## Example

```json
{
  "cmd": "sketch.offset",
  "curves": [
    "c1",
    "c2",
    "c3",
    "c4"
  ],
  "distance": 2,
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch.offset",
  "curves": [
    "c1"
  ],
  "direction": "two_sides",
  "distance": 3,
  "distance2": 5,
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch.offset",
  "constrained": false,
  "construction": true,
  "curves": [
    "c1",
    "c2"
  ],
  "distance": 2,
  "sketch": "F1"
}
```

## Result

Notes: offsets the chain to the right of its direction (a closed curve: a positive distance is out), held to the source by constraints on one parameter for the distance, as an `offsets` record of the sketch (derived, computed after every solve, when the chain has an ellipse, an elliptical arc or a spline); result `made` (the curves, the first side's then the second's), `constraints` [the offset's id; both sides' with `direction`], `warnings` and `notes`; a curve the same as another counts once; curves that vanish at the distance are left out and their neighbours trimmed to meet, named in the record's `dropped` and the result's `notes`; lines on one line across them are one result (`merged`), and a closed chain may fall into several outlines in one record (`outlines`); curves that are no chain are refused with the reason and its places; `constrained: false` makes the same curves as plain sketch geometry, `construction: true` makes them construction curves; `sketch.trim`, `sketch.extend`, `sketch.fillet`, `sketch.chamfer` or `sketch.convert_projected` on one of its curves, or `sketch.remove` of the offset, frees its curves from the source as plain sketch geometry; one undo step; see [Sketch offsets](../topics/sketch-commands.md#sketch-offsets)

## Refusals and errors

- offsets the chain to the right of its direction (a closed curve: a positive distance is out), held to the source by constraints on one parameter for the distance, as an `offsets` record of the sketch (derived, computed after every solve, when the chain has an ellipse, an elliptical arc or a spline); result `made` (the curves, the first side's then the second's), `constraints` [the offset's id; both sides' with `direction`], `warnings` and `notes`; a curve the same as another counts once; curves that vanish at the distance are left out and their neighbours trimmed to meet, named in the record's `dropped` and the result's `notes`; lines on one line across them are one result (`merged`), and a closed chain may fall into several outlines in one record (`outlines`); curves that are no chain are refused with the reason and its places; `constrained: false` makes the same curves as plain sketch geometry, `construction: true` makes them construction curves; `sketch.trim`, `sketch.extend`, `sketch.fillet`, `sketch.chamfer` or `sketch.convert_projected` on one of its curves, or `sketch.remove` of the offset, frees its curves from the source as plain sketch geometry; one undo step; see [Sketch offsets](../topics/sketch-commands.md#sketch-offsets)

## Also described in

- [Feature definitions › sketch › Offsets of a sketch](../topics/feature-definitions.md#offsets-of-a-sketch)
- [Sketch commands › Sketch offsets](../topics/sketch-commands.md#sketch-offsets)
- [Sketch commands › Sketch offsets › Offset chains](../topics/sketch-commands.md#offset-chains)
- [Sketch commands › Sketch offsets › Rounded corners of offsets](../topics/sketch-commands.md#rounded-corners-of-offsets)
- [Sketch commands › Sketch offsets › Edit Offset between One Side and a pair](../topics/sketch-commands.md#edit-offset-between-one-side-and-a-pair)
- [Sketch commands › Sketch offsets › Offset's Maintain Source Construction Mode](../topics/sketch-commands.md#offsets-maintain-source-construction-mode)
- [Sketch commands › Sketch offsets › An outward offset of the automatic face outline bounds a band](../topics/sketch-commands.md#an-outward-offset-of-the-automatic-face-outline-bounds-a-band)
- [Projections › Projected outlines and their offsets](../topics/projections.md#projected-outlines-and-their-offsets)
- [Editing curves in a 3D sketch](../topics/editing-curves-in-a-3d-sketch.md)
