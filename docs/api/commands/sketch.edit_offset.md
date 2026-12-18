# `sketch.edit_offset`

Changes an offset's distance, side or corners; of an offset to both sides, both sides; its direction turns an offset to one side into a pair and back.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.edit_offset", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `offset` | string |  |  | yes | The offset (k<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `corners` | one of `sharp`, `round` |  |  | no | Its corners; left out: as they are |
| `direction` | one of `one_side`, `two_sides`, `symmetric` |  |  | no | one_side: keeps this side and removes the other; two_sides or symmetric: of an offset to one side, makes its other side; left out: as it is |
| `distance` | number or string | mm or rad |  | no | Its distance: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `distance2` | number or string | mm or rad |  | no | The other side's distance (two_sides); required to make an offset to one side two_sides: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `flip` | boolean |  | `false` | no | To the other side |

## Example

```json
{
  "cmd": "sketch.edit_offset",
  "distance": 3,
  "offset": "k8",
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch.edit_offset",
  "direction": "two_sides",
  "distance2": 5,
  "offset": "k8",
  "sketch": "F1"
}
```

## Result

Notes: the distance changes, `flip` moves it to the other side, other `corners` make it again with them; the curves keep their ids; when other curves vanish at the new distance the offset is made again, kept curves keeping their ids and a curve that comes back getting a new one

## Also described in

- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Sketch commands › Rounded corners of offsets and partly implied constraints](../topics/sketch-commands.md#rounded-corners-of-offsets-and-partly-implied-constraints)
- [An outward offset of the automatic face outline bounds a band](../topics/an-outward-offset-of-the-automatic-face-outline-bounds-a-band.md)
- [Sketch offsets to both sides: Two Sides and Symmetric](../topics/sketch-offsets-to-both-sides-two-sides-and-symmetric.md)
- [Edit Offset between One Side and a pair](../topics/edit-offset-between-one-side-and-a-pair.md)
- [One sketch dimension label per offset distance](../topics/one-sketch-dimension-label-per-offset-distance.md)
- [Offset across a Coincident at a projected end](../topics/offset-across-a-coincident-at-a-projected-end.md)
- [Circles tangent to derived offsets](../topics/circles-tangent-to-derived-offsets.md)
- [Offset's Maintain Source Construction Mode](../topics/offsets-maintain-source-construction-mode.md)
- [Offset's Constrain to Source and Geometry Type](../topics/offsets-constrain-to-source-and-geometry-type.md)
