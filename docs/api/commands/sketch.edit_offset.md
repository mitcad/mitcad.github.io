# `sketch.edit_offset`

Changes an offset's distance, side or corners; of an offset to both sides, both sides; its direction turns an offset to one side into a pair and back.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.edit_offset", …}`.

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

Notes: the distance changes, `flip` moves the offset to the other side, other `corners` make it again with them; of an offset with a pair, both sides; `direction` turns an offset to one side into a pair and a pair into an offset to one side; the curves keep their ids; when curves vanish or come back at the new distance the offset is made again, kept curves keeping their ids and a curve that comes back getting a new one; result `made` (the picked side's curves, then the other side's); one undo step; see [Sketch offsets to both sides](../topics/sketch-commands.md#sketch-offsets-to-both-sides) and [Edit Offset between One Side and a pair](../topics/sketch-commands.md#edit-offset-between-one-side-and-a-pair)

## Refusals and errors

- `offset` (`k8`), `distance` (value; a negative number is refused: flip the side instead), `flip`, `corners` (`"sharp"` or `"round"`; left out, as they are), `direction` (`"one_side"`, `"two_sides"` or `"symmetric"`; left out, as it is), `distance2` (the other side's distance, Two Sides)

## Also described in

- [Feature definitions › sketch › Offsets of a sketch](../topics/feature-definitions.md#offsets-of-a-sketch)
- [Sketch commands › Sketch offsets](../topics/sketch-commands.md#sketch-offsets)
- [Sketch commands › Sketch offsets › Offset chains](../topics/sketch-commands.md#offset-chains)
- [Sketch commands › Sketch offsets › Rounded corners of offsets](../topics/sketch-commands.md#rounded-corners-of-offsets)
- [Sketch commands › Sketch offsets › Sketch offsets to both sides](../topics/sketch-commands.md#sketch-offsets-to-both-sides)
- [Sketch commands › Sketch offsets › Edit Offset between One Side and a pair](../topics/sketch-commands.md#edit-offset-between-one-side-and-a-pair)
- [Sketch commands › Sketch offsets › Offset's Maintain Source Construction Mode](../topics/sketch-commands.md#offsets-maintain-source-construction-mode)
- [Sketch commands › Sketch offsets › Offset's Constrain to Source and Geometry Type](../topics/sketch-commands.md#offsets-constrain-to-source-and-geometry-type)
- [Sketch commands › Sketch offsets › An outward offset of the automatic face outline bounds a band](../topics/sketch-commands.md#an-outward-offset-of-the-automatic-face-outline-bounds-a-band)
- [Sketch commands › Sketch offsets › One sketch dimension label per offset distance](../topics/sketch-commands.md#one-sketch-dimension-label-per-offset-distance)
- [Sketch commands › Sketch offsets › Circles tangent to derived offsets](../topics/sketch-commands.md#circles-tangent-to-derived-offsets)
