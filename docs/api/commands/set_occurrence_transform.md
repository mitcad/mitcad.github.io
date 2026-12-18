# `set_occurrence_transform`

Places an occurrence.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "set_occurrence_transform", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: its uid (O3), name (Bracket:1) or path from the root (O1/O4) |
| `transform` | array of array of number or object | mm or rad |  | yes | Its placement: 3 or 4 rows of 4 numbers (a rotation and a translation in mm), or {"translation": [x, y, z] (mm, default 0), "rotation": {"axis": [x, y, z], "angle": a number in radians or a text with an angle unit ("90 deg"), right-handed}} (the rotation about an axis through the origin, applied first) |
| `capture` | boolean |  | `false` | no | Capture the position as a feature on the timeline |

## Example

```json
{
  "cmd": "set_occurrence_transform",
  "occurrence": "O1",
  "transform": {
    "rotation": {
      "angle": 1.5,
      "axis": [
        0,
        0,
        1
      ]
    },
    "translation": [
      0,
      0,
      20
    ]
  }
}
```

## Result

feature (the position captured on the timeline, or null).

`feature`: the capture, or null

## In the reference

- A `transform` is 3 or 4 rows of 4 numbers (a 4x4 matrix ends with `[0, 0, 0, 1]`), or `{"translation": [x, y, z], "rotation": {"axis": [x, y, z], "angle": a}}` (both optional; the rotation about the origin comes first). The same in `create_component`, `set_occurrence_transform`, `copy_occurrence`, `paste_new`, `insert_component`, `insert_board` and `pose_occurrence`'s `by`.

## Also described in

- [Components and occurrences](../topics/components-and-occurrences.md)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [Joints › Placements kept rigid](../topics/joints.md#placements-kept-rigid)
- [Import and export › Design files of other formats as components](../topics/import-and-export.md#design-files-of-other-formats-as-components)
- [A whole design linked with its components](../topics/a-whole-design-linked-with-its-components.md)
- [Rigid Groups hold where they were made](../topics/rigid-groups-hold-where-they-were-made.md)
