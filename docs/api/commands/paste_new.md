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

## Also described in

- [Copied features keep their names](../topics/copied-features-keep-their-names.md)
- [Properties](../topics/properties.md)
- [Properties › Values that refer to other values](../topics/properties.md#values-that-refer-to-other-values)
- [Parameters and properties in drawings' texts › Parameters in drawings' texts](../topics/parameters-and-properties-in-drawings-texts.md#parameters-in-drawings-texts)
- [Geometry of other components › Sketch profiles of another component › Profile links through copies, moves, saves and replacements](../topics/geometry-of-other-components.md#profile-links-through-copies-moves-saves-and-replacements)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
- [Joints › Joint commands and queries](../topics/joints.md#joint-commands-and-queries)
- [Links between components in copies and moves](../topics/links-between-components-in-copies-and-moves.md)
- [When components were made and copied](../topics/when-components-were-made-and-copied.md)
- [Convert to Features](../topics/convert-to-features.md)
- [Visibility and display](../topics/visibility-and-display.md)
- [Visibility and display › New content under hidden parents and in an isolation](../topics/visibility-and-display.md#new-content-under-hidden-parents-and-in-an-isolation)
- [Materials › A body's appearance and its material](../topics/materials.md#a-bodys-appearance-and-its-material)
