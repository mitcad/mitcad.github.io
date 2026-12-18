# `edit_feature`

Replaces a feature's definition (the same type) and recomputes.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "edit_feature", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` | feature definition |  |  | yes | A feature definition: its `type` and that type's fields; see the [feature types](../index.md#feature-types). |
| `uid` | string |  |  | yes | The feature (F<number>; a name is refused) |
| `display_size` | number or null | mm |  | no | A construction plane's square side or axis's length as drawn, mm, set in the same undo step; null clears it (drawn fitted), left out keeps it |

## Example

```json
{
  "cmd": "edit_feature",
  "def": {
    "extent": {
      "distance": "h",
      "type": "distance"
    },
    "operation": "new_body",
    "profiles": [
      {
        "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
        "sketch": "F1"
      }
    ],
    "type": "extrude"
  },
  "uid": "F2"
}
```

## Result

parameters created.

`parameters` (created); `user_parameters` and `notes` when a value that uses its slot's own parameter kept that parameter as a user parameter ([Values](../topics/values.md)); when the edit makes a new component placed beside a component that takes no components `placed_in`, `instead_of`, `placement_warning` (Design policy)

the edit and the size in one undo step (the edit's label; `Resize Plane1` when the definition stays as it was)

## In the reference

- A preview (`preview` of `add_feature` or `edit_feature`) takes the same `display_size`: its `datum` `drawn` is at that size (`source` `display_size`); null draws it fitted, left out an edited feature's own size.

## Also described in

- [Values](../topics/values.md)
- [Feature definitions](../topics/feature-definitions.md)
- [Feature definitions › extrude](../topics/feature-definitions.md#extrude)
- [Feature definitions › hole](../topics/feature-definitions.md#hole)
- [Feature definitions › thread](../topics/feature-definitions.md#thread)
- [Feature definitions › loft](../topics/feature-definitions.md#loft)
- [Feature definitions › Patterns › Copies of a grid named by their cells](../topics/feature-definitions.md#copies-of-a-grid-named-by-their-cells)
- [Commands](../topics/commands.md)
- [Commands › Visibility and display › A sketch that stays shown when a feature uses it](../topics/commands.md#a-sketch-that-stays-shown-when-a-feature-uses-it)
- [Preview](../topics/preview.md)
- [Scripts](../topics/scripts.md)
- [Sketch commands](../topics/sketch-commands.md)
- [Joints](../topics/joints.md)
- [Move to User Parameters: a model parameter of a feature or a sketch](../topics/move-to-user-parameters-a-model-parameter-of-a-feature-or-a-sketch.md)
- [Kerf Cuts](../topics/kerf-cuts.md)
- [Punch](../topics/punch.md)
- [A preview's answer from mitcad-cli run](../topics/a-previews-answer-from-mitcad-cli-run.md)
- [Reference Faces and Reference Edges](../topics/reference-faces-and-reference-edges.md)
- [Two-sided rectangular patterns](../topics/two-sided-rectangular-patterns.md)
- [Rectangular patterns to an object](../topics/rectangular-patterns-to-an-object.md)
