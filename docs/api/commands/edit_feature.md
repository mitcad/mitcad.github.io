# `edit_feature`

Replaces a feature's definition (the same type) and recomputes.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "edit_feature", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` | feature definition |  |  | yes | A feature definition: its `type` and that type's fields; see the [feature types](../index.md#feature-types). |
| `uid` | string |  |  | yes | The feature (F<number>; a name is refused) |
| `display_size` | number or null | mm |  | no | A construction plane's square side or axis's length as drawn, mm, set in the same undo step; null clears it (drawn fitted), left out keeps it |
| `follow_kind` | boolean |  | `false` | no | A joint or motion link whose type the edit changes is renamed after its new type (Revolute1 becomes Rigid1) while its name is automatic, in the same undo step; a name the user gave stays |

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

`parameters` (created); `user_parameters` and `notes` when a value that uses its slot's own parameter kept that parameter as a user parameter ([Values](../topics/values.md)); when the edit makes a new component placed beside a component that takes no components `placed_in`, `instead_of`, `placement_warning` ([Design policy](../topics/design-policy.md)); one undo step, the edit's label (`Resize Plane1` when only the display size changes)

## Refusals and errors

- `uid`, `def` (same type); `display_size` (optional, mm, as for `add_feature`: null clears it, left out keeps it; refused before the feature changes)

## Also described in

- [Values](../topics/values.md)
- [Feature definitions](../topics/feature-definitions.md)
- [Commands](../topics/commands.md)
- [Features that follow an operation change](../topics/features-that-follow-an-operation-change.md)
- [Failed features in command results](../topics/failed-features-in-command-results.md)
- [Preview](../topics/preview.md)
- [Scripts](../topics/scripts.md)
- [Scripts › A preview's answer from mitcad-cli run](../topics/scripts.md#a-previews-answer-from-mitcad-cli-run)
- [Design policy](../topics/design-policy.md)
- [Parameter commands and queries › Move to User Parameters](../topics/parameter-commands-and-queries.md#move-to-user-parameters)
- [Sketch commands](../topics/sketch-commands.md)
- [Feature definitions › reference_faces, reference_edges › Linked and detached references](../topics/feature-definitions.md#linked-and-detached-references)
- [Feature definitions › spatial_sketch](../topics/feature-definitions.md#spatial_sketch)
- [Feature definitions › equation_curve](../topics/feature-definitions.md#equation_curve)
- [Feature definitions › curve_on_face › Curve on Face's held ends](../topics/feature-definitions.md#curve-on-faces-held-ends)
- [Feature definitions › construction_plane, construction_axis, construction_point › Path limits in the preview](../topics/feature-definitions.md#path-limits-in-the-preview)
- [Feature definitions › construction_plane, construction_axis, construction_point › Display size and Keep Screen Size](../topics/feature-definitions.md#display-size-and-keep-screen-size)
- [Feature definitions › extrude › Extrude's start and extents](../topics/feature-definitions.md#extrudes-start-and-extents)
- [Feature definitions › extrude › Extrude's automatic operation](../topics/feature-definitions.md#extrudes-automatic-operation)
- [Feature definitions › Patterns › rectangular_pattern](../topics/feature-definitions.md#rectangular_pattern)
