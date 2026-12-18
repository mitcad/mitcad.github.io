# `snap_fit`

A cantilever arm `thickness` across (away from `hook`), `width` wide (centred on the point) and `length` up from the face, its face on the hook's side on the point; the catch at its tip sticks out…

A feature definition of type `snap_fit` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Plastic part features › snap_fit](../topics/plastic-part-features.md#snap_fit).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F15.b0",
    "catch_depth": 1,
    "catch_length": 3,
    "face": "F15:top",
    "hook": [
      1,
      0,
      0
    ],
    "length": 15,
    "point": [
      20,
      20,
      4
    ],
    "thickness": 1.5,
    "type": "snap_fit",
    "width": 6
  }
}
```

## In the reference

```json
{"type": "snap_fit", "body": "F15.b0", "face": "F15:top", "point": [20, 20, 4],
 "hook": [1, 0, 0], "length": 15, "thickness": 1.5, "width": 6,
 "catch_depth": 1, "catch_length": 3}
```

A cantilever arm `thickness` across (away from `hook`), `width` wide (centred on the point) and `length` up from the face, its face on the hook's side on the point; the catch at its tip sticks out `catch_depth` towards `hook` (across the direction) over `catch_length` (shorter than the arm), a triangle from its foot out to the tip. Faces `side(c1)` … `side(c6)` round its side profile (c1 the arm's foot, c2 its face on the hook's side, c3 and c4 the catch, c5 the tip, c6 its back), its ends `start(…)` and `end(…)`. It can be patterned and mirrored.
