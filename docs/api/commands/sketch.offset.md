# `sketch.offset`

Offsets a chain of joined curves, or a closed curve, to its right (a closed curve: positive is out).

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.offset", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` | array of string |  |  | yes | The chain (c<n>) |
| `distance` | number or string | mm or rad |  | yes | The distance: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `constrained` | boolean |  | `true` | no | Constrain to Source: the curves stay an offset of the source; false: the same curves as plain, freely editable sketch geometry, without the offset's record, dimensions, helpers or tangents |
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

Notes: to the right of the chain direction (a closed curve: positive is out); one parameter for the distance; an `offsets` record (derived with ellipses and splines); result `constraints` [the offset's id] and `warnings`; a curve the same as another counts once, see [Projected outlines and their offsets](../topics/sketch-commands.md#projected-outlines-and-their-offsets); curves that vanish at the distance are left out and their neighbors trimmed to meet, named in the record's `dropped` and the result's `notes` (see `offsets` in the sketch definition); lines on one line across them are one result (`merged`), and a closed chain may fall into several outlines in one record (`outlines`); `sketch.trim`, `sketch.extend`, `sketch.fillet`, `sketch.chamfer` or `sketch.convert_projected` on one of its curves, or `sketch.remove` of the offset, frees its curves from the source as plain sketch geometry

## Also described in

- [Sketch commands › Rounded corners of offsets and partly implied constraints](../topics/sketch-commands.md#rounded-corners-of-offsets-and-partly-implied-constraints)
- [Sketch commands › Projected outlines and their offsets](../topics/sketch-commands.md#projected-outlines-and-their-offsets)
- [An outward offset of the automatic face outline bounds a band](../topics/an-outward-offset-of-the-automatic-face-outline-bounds-a-band.md)
- [Sketch offsets to both sides: Two Sides and Symmetric](../topics/sketch-offsets-to-both-sides-two-sides-and-symmetric.md)
- [Edit Offset between One Side and a pair](../topics/edit-offset-between-one-side-and-a-pair.md)
- [One sketch dimension label per offset distance](../topics/one-sketch-dimension-label-per-offset-distance.md)
- [Offset across a Coincident at a projected end](../topics/offset-across-a-coincident-at-a-projected-end.md)
- [Offset's refusal at an inactive Coincident](../topics/offsets-refusal-at-an-inactive-coincident.md)
- [The places of Offset's chain refusal](../topics/the-places-of-offsets-chain-refusal.md)
- [Offset's Maintain Source Construction Mode](../topics/offsets-maintain-source-construction-mode.md)
- [Offset's Constrain to Source and Geometry Type](../topics/offsets-constrain-to-source-and-geometry-type.md)
