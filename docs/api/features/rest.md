# `rest`

A pad centred on the point: round (`width` the diameter) or, with `length`, a rectangle `length` along `along` (default the direction × X, as a boss's first rib) and `width` across; `height` high,…

A feature definition of type `rest` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Plastic part features › rest](../topics/plastic-part-features.md#rest).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "along": [
      1,
      0,
      0
    ],
    "body": "F10.b0",
    "draft_angle": "2 deg",
    "face": "F10:top",
    "height": 4,
    "length": 20,
    "point": [
      430,
      30,
      3
    ],
    "rule": "F2",
    "thickness": 1,
    "type": "rest",
    "width": 10
  }
}
```

## In the reference

```json
{"type": "rest", "body": "F10.b0", "face": "F10:top", "point": [430, 30, 3],
 "along": [1, 0, 0], "width": 10, "length": 20, "height": 4,
 "draft_angle": "2 deg", "thickness": 1, "rule": "F2"}
```

A pad centred on the point: round (`width` the diameter) or, with `length`, a rectangle `length` along `along` (default the direction × X, as a boss's first rib) and `width` across; `height` high, narrowing by its draft (default the rule's, else none), solid or with `thickness` a wall (thinner than half its width). Faces: its walls `side(c1)` … `side(c4)` (round: `side(c1)`), its hollow's `side(c5)` … (`side(c2)`), its top `end(…)`. Refused: a draft that closes it (or its wall) before its top. It can be patterned and mirrored.
