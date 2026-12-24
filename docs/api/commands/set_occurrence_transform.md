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

## Also described in

- [Components and occurrences](../topics/components-and-occurrences.md)
- [Components and occurrences › Component features: component_from_bodies, capture_position](../topics/components-and-occurrences.md#component-features-component_from_bodies-capture_position)
- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
- [Rigid groups](../topics/rigid-groups.md)
- [Rigid groups › How rigid groups hold](../topics/rigid-groups.md#how-rigid-groups-hold)
- [Flexible subassemblies › Placements kept rigid](../topics/flexible-subassemblies.md#placements-kept-rigid)
- [Movement levels of components](../topics/movement-levels-of-components.md)
- [Asking before moving components off assembly constraints](../topics/asking-before-moving-components-off-assembly-constraints.md)
- [A whole design linked with its components](../topics/a-whole-design-linked-with-its-components.md)
- [Import and export › Design files of other formats as components](../topics/import-and-export.md#design-files-of-other-formats-as-components)
