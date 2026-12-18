# `create_component`

Makes a new empty component with one occurrence in the active component.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "create_component", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `activate` | boolean |  | `true` | no | Activate the new component |
| `name` | string |  |  | no | Its name; default the next Component<n> |
| `policy` | string or object |  |  | no | Its design policy: a preset (hybrid, part or assembly) or an object of settings (true or false) over the general defaults: sketches, features, components, attach_to_others, attachments_from_others, first_sketch_attaches, first_sketch_attachments_from_others, reference_others, references_from_others; the general defaults when left out |
| `transform` | array of array of number or object | mm or rad |  | no | Where its occurrence is placed; default where it is: 3 or 4 rows of 4 numbers (a rotation and a translation in mm), or {"translation": [x, y, z] (mm, default 0), "rotation": {"axis": [x, y, z], "angle": a number in radians or a text with an angle unit ("90 deg"), right-handed}} (the rotation about an axis through the origin, applied first) |

## Example

```json
{
  "cmd": "create_component",
  "name": "Bracket"
}
```

```json
{
  "activate": false,
  "cmd": "create_component",
  "name": "Arm",
  "policy": "part",
  "transform": {
    "translation": [
      50,
      0,
      0
    ]
  }
}
```

## Result

component, occurrence, name; placed_in, instead_of and placement_warning when it went beside an active component that takes no components.

`component`, `occurrence`, `name`; `placed_in`, `instead_of`, `placement_warning` when it went beside an active component that takes no components (Design policy)

## In the reference

- A `transform` is 3 or 4 rows of 4 numbers (a 4x4 matrix ends with `[0, 0, 0, 1]`), or `{"translation": [x, y, z], "rotation": {"axis": [x, y, z], "angle": a}}` (both optional; the rotation about the origin comes first). The same in `create_component`, `set_occurrence_transform`, `copy_occurrence`, `paste_new`, `insert_component`, `insert_board` and `pose_occurrence`'s `by`.

## Also described in

- [Components and occurrences](../topics/components-and-occurrences.md)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [A project's design policy and own presets](../topics/a-projects-design-policy-and-own-presets.md)
- [Design presets of new and closed designs](../topics/design-presets-of-new-and-closed-designs.md)
- [Assembly Pose](../topics/assembly-pose.md)
- [Design policy](../topics/design-policy.md)
- [New content under hidden parents is shown](../topics/new-content-under-hidden-parents-is-shown.md)
- [Gear Drive](../topics/gear-drive.md)
- [Joints inside a library design](../topics/joints-inside-a-library-design.md)
