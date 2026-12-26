# `copy_occurrence`

Another occurrence of the same component (a linked copy).

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "copy_occurrence", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: its uid (O3), name (Bracket:1) or path from the root (O1/O4) |
| `transform` | array of array of number or object | mm or rad |  | no | Where the copy is placed; default where the original is: 3 or 4 rows of 4 numbers (a rotation and a translation in mm), or {"translation": [x, y, z] (mm, default 0), "rotation": {"axis": [x, y, z], "angle": a number in radians or a text with an angle unit ("90 deg"), right-handed}} (the rotation about an axis through the origin, applied first) |

## Example

```json
{
  "cmd": "copy_occurrence",
  "occurrence": "O1",
  "transform": {
    "translation": [
      40,
      0,
      0
    ]
  }
}
```

## Result

occurrence, name.

`occurrence`, `name`

## Also described in

- [Copied features keep their names](../topics/copied-features-keep-their-names.md)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
- [Assembly constraints › Constraint rows a later feature moves off](../topics/assembly-constraints.md#constraint-rows-a-later-feature-moves-off)
- [Flexible subassemblies › Making an occurrence flexible](../topics/flexible-subassemblies.md#making-an-occurrence-flexible)
- [When components were made and copied](../topics/when-components-were-made-and-copied.md)
- [Component libraries › Library designs of several parts](../topics/component-libraries.md#library-designs-of-several-parts)
