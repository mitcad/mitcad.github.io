# `sketch.rectangular_pattern`

Copies in rows and columns.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.rectangular_pattern", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `count` | array of integer |  |  | yes | [n1, n2] |
| `entities` | array of string |  |  | yes | The originals (p<n>, c<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `spacing` | array of number or string |  |  | yes | [s1, s2]: values, signed, not zero |
| `direction` | array of number |  | `[1,0]` | no | The first direction |
| `direction2` | array of number |  |  | no | The second direction, not parallel to the first; default a quarter turn from the first |
| `distance_type` | array of one of `spacing`, `extent`, `fit` |  | `["spacing","spacing"]` | no | Per direction, what its spacing value is: spacing (instance to instance), extent (first to last instance position), or fit (Fit to Extent: the count is as many complete sets of the originals as the extent holds, each the originals' width plus the gap apart; the given count is not read). Not with guide or size_increment when fit |
| `gap` | array of number or string |  |  | no | Per direction, Fit to Extent's Minimum Gap between the sets, zero or more; default 0 |
| `guide` | object |  |  | no | One row only: each copy's guided point slides along the second direction onto the guide, with the points of the curves centered on it |
| `size_increment` | object |  |  | no | The copies of the circle measure the dimension plus the step times their place in the copy order |
| `symmetric` | array of boolean |  |  | no | Per direction: the originals in the middle (an odd count) |

## Example

```json
{
  "cmd": "sketch.rectangular_pattern",
  "count": [
    3,
    2
  ],
  "entities": [
    "c5"
  ],
  "sketch": "F1",
  "spacing": [
    10,
    "pitch"
  ]
}
```

## Result

constraints (the pattern's id).

Notes: a `patterns` record; 2 to 1000 instances in all; result `constraints` [the pattern's id]

## Also described in

- [Sketch commands › Sketch patterns](../topics/sketch-commands.md#sketch-patterns)
- [Sketch commands › Sketch patterns › Guided copies and size increments of sketch rectangular patterns](../topics/sketch-commands.md#guided-copies-and-size-increments-of-sketch-rectangular-patterns)
- [Sketch commands › Sketch patterns › Sketch Rectangular Pattern's Distance Type](../topics/sketch-commands.md#sketch-rectangular-patterns-distance-type)
