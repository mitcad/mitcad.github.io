# `paste_new`

An independent copy of an occurrence's component (Paste New) as a new component with one occurrence.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "paste_new", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: its uid (O3), name (Bracket:1) or path from the root (O1/O4) |
| `transform` | array of array of number or object | mm or rad |  | no | Where the copy is placed; default where the original is: 3 or 4 rows of 4 numbers (a rotation and a translation in mm), or {"translation": [x, y, z] (mm, default 0), "rotation": {"axis": [x, y, z], "angle": a number in radians or a text with an angle unit ("90 deg"), right-handed}} (the rotation about an axis through the origin, applied first) |

## Example

```json
{
  "cmd": "paste_new",
  "occurrence": "Bracket:1"
}
```

## Result

component, occurrence, name.

`component`, `occurrence`, `name`

## In the reference

- A `transform` is 3 or 4 rows of 4 numbers (a 4x4 matrix ends with `[0, 0, 0, 1]`), or `{"translation": [x, y, z], "rotation": {"axis": [x, y, z], "angle": a}}` (both optional; the rotation about the origin comes first). The same in `create_component`, `set_occurrence_transform`, `copy_occurrence`, `paste_new`, `insert_component`, `insert_board` and `pose_occurrence`'s `by`.

## Also described in

- [Commands › Visibility and display](../topics/commands.md#visibility-and-display)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [Joints › Commands and queries](../topics/joints.md#commands-and-queries)
- [Sketch profiles of other components through copies, moves, saves and replacements](../topics/sketch-profiles-of-other-components-through-copies-moves-saves-and-replacements.md)
- [Copied features keep their names](../topics/copied-features-keep-their-names.md)
- [New content under hidden parents is shown](../topics/new-content-under-hidden-parents-is-shown.md)
