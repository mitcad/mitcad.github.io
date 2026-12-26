# `create_component`

Makes a new empty component with one occurrence in the active component.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "create_component", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `activate` | boolean |  | `true` | no | Activate the new component |
| `name` | string |  |  | no | Its name; default the next Component<n> |
| `policy` | string or object |  |  | no | Its design policy: a preset (hybrid, part or assembly) or an object of settings (true or false) over the general defaults: sketches, features, components, attach_to_others, attachments_from_others, first_sketch_attaches, first_sketch_attachments_from_others, reference_others, references_from_others, and movement (free, joints or play); the general defaults when left out |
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

`component`, `occurrence`, `name`; `placed_in`, `instead_of`, `placement_warning` when it went beside an active component that takes no components ([Design policy](../topics/design-policy.md)); `first` (true) when it is the only occurrence of the component it went into ([The first inserted occurrence grounded](../topics/the-first-inserted-occurrence-grounded.md))

## Also described in

- [Design policy](../topics/design-policy.md)
- [Design policy › Design presets of new and closed designs](../topics/design-policy.md#design-presets-of-new-and-closed-designs)
- [Design policy › A project's design policy and own presets](../topics/design-policy.md#a-projects-design-policy-and-own-presets)
- [Gear Drive](../topics/gear-drive.md)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
- [Joints › Joints in library designs](../topics/joints.md#joints-in-library-designs)
- [Assembly poses and positions › Assembly Pose](../topics/assembly-poses-and-positions.md#assembly-pose)
- [Movement levels of components](../topics/movement-levels-of-components.md)
- [Ground first component](../topics/ground-first-component.md)
- [The first inserted occurrence grounded](../topics/the-first-inserted-occurrence-grounded.md)
- [When components were made and copied](../topics/when-components-were-made-and-copied.md)
- [Visibility and display › New content under hidden parents and in an isolation](../topics/visibility-and-display.md#new-content-under-hidden-parents-and-in-an-isolation)
