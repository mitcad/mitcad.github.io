# `sketch.paste`

Pastes copied sketch geometry (a sketch_fragment answer's fragment).

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.paste", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `fragment` | object |  |  | yes | The fragment |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `at` | array of number | mm |  | no | Where its base point goes; where it was when left out: [x, y] in mm, sketch coordinates (numbers only) |

## Example

```json
{
  "at": [
    20,
    0
  ],
  "cmd": "sketch.paste",
  "fragment": {
    "base": [
      0,
      0
    ],
    "entities": [],
    "version": 1
  },
  "sketch": "F1"
}
```

## Result

Notes: adds the copied geometry with new ids, `made` in the fragment's order; result also `kept`, `left_out`, `values` and `warnings` (dimensions that took their values, constraints dropped); one undo step `Paste into Sketch2`; refuses a 3D sketch's copy, a newer `version`, curves using points the fragment lacks, an empty fragment, a place that is not finite; see [Copy and paste of sketch geometry](../topics/sketch-commands.md#copy-and-paste-of-sketch-geometry)

## Refusals and errors

- adds the copied geometry with new ids, `made` in the fragment's order; result also `kept`, `left_out`, `values` and `warnings` (dimensions that took their values, constraints dropped); one undo step `Paste into Sketch2`; refuses a 3D sketch's copy, a newer `version`, curves using points the fragment lacks, an empty fragment, a place that is not finite; see [Copy and paste of sketch geometry](../topics/sketch-commands.md#copy-and-paste-of-sketch-geometry)

## Also described in

- [Sketch commands › Copy and paste of sketch geometry](../topics/sketch-commands.md#copy-and-paste-of-sketch-geometry)
- [Sketch commands › Paste a sketch as a new sketch](../topics/sketch-commands.md#paste-a-sketch-as-a-new-sketch)
- [Sketch queries](../topics/sketch-queries.md)
- [3D sketch commands › Copy and paste of 3D sketch geometry](../topics/3d-sketch-commands.md#copy-and-paste-of-3d-sketch-geometry)
