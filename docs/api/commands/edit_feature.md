# `edit_feature`

Replaces a feature's definition (the same type) and recomputes.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "edit_feature", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` | feature definition |  |  | yes | A feature definition: its `type` and that type's fields; see the [feature types](../index.md#feature-types). |
| `uid` | string |  |  | yes | The feature (F<number>; a name is refused) |
| `display_offset` | array or null | mm |  | no | A construction plane's drawing moved from where it is fitted, mm along the plane's x and y axes, in the same undo step; null puts it back, left out keeps it |
| `display_size` | number or array or null | mm |  | no | A construction plane's square side (or [width, height]) or axis's length as drawn, mm, set in the same undo step; null clears it (drawn fitted), left out keeps it |
| `follow_kind` | boolean |  | `false` | no | A joint or motion link whose type the edit changes is renamed after its new type (Revolute1 becomes Rigid1) while its name is automatic, in the same undo step; a name the user gave stays |
| `name` | string |  |  | no | The feature's name from now on, set in the same undo step; left out keeps it |
| `screen_size` | boolean |  |  | no | Keep Screen Size of a construction plane or axis (drawn at a size on the screen whatever the zoom), set in the same undo step; left out keeps it |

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

`parameters` (created); `user_parameters` and `notes` when a value that uses its slot's own parameter kept that parameter as a user parameter ([Values](../topics/values.md)); `areas` as for `add_feature`; when the edit makes a new component placed beside a component that takes no components `placed_in`, `instead_of`, `placement_warning` ([Design policy](../topics/design-policy.md)); one undo step, the edit's label (`Resize Plane1` when only the display size changes)

## Refusals and errors

- `uid`, `def` (same type); `display_size`, `display_offset` (optional, as for `add_feature`: null clears it, left out keeps it; refused before the feature changes) and `screen_size` (optional: left out keeps it); `name` (optional: the feature's name from now on, set in the same undo step; an empty one is refused before the feature changes)

## In the reference

- After a command, new bodies get display names (`Body1`, `Body2`, … the next free number), which are saved. After an `add_feature` or `edit_feature` (sent itself, not run by another command), a new body that would get a `Body<n>` and is the only body of its component takes the component's name instead (New Component named Bracket, then an Extrude in it, makes the body Bracket), unless the component is the root, still has a default `Component<n>` name, is named by a formula, is linked (or in a linked design) or a library part, the body is a `base` or `derived_part` body, or another body has the name. Opening a design, Recompute All, Update Link, imports, links and the copy commands (Paste New, Make Unique) name new bodies `Body<n>` as before; the name comes and goes with the command's undo step. A second body in the component takes the next free `Body<n>`. A solid weld's bead is named `WeldBody<n>` instead, numbered with the other bodies (`Body1`, `Body2`, `WeldBody3`, `Body4`), and never takes the component's name.

## Also described in

- [Values](../topics/values.md)
- [Feature definitions](../topics/feature-definitions.md)
- [Commands](../topics/commands.md)
- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Features that follow an operation change](../topics/features-that-follow-an-operation-change.md)
- [Failed features in command results](../topics/failed-features-in-command-results.md)
- [Preview](../topics/preview.md)
- [Scripts](../topics/scripts.md)
- [Scripts › A preview's answer from mitcad-cli run](../topics/scripts.md#a-previews-answer-from-mitcad-cli-run)
- [Design policy](../topics/design-policy.md)
- [A base feature's brief definition](../topics/a-base-features-brief-definition.md)
- [The material a preview removes](../topics/the-material-a-preview-removes.md)
- [The name a feature takes by default](../topics/the-name-a-feature-takes-by-default.md)
- [Parameter commands and queries › Move to User Parameters](../topics/parameter-commands-and-queries.md#move-to-user-parameters)
- [Sketch commands](../topics/sketch-commands.md)
- [Airfoils in a sketch › An airfoil from a file](../topics/airfoils-in-a-sketch.md#an-airfoil-from-a-file)
- [Feature definitions › reference_faces, reference_edges › Linked and detached references](../topics/feature-definitions.md#linked-and-detached-references)
- [Feature definitions › spatial_sketch](../topics/feature-definitions.md#spatial_sketch)
- [Feature definitions › equation_curve](../topics/feature-definitions.md#equation_curve)
- [Feature definitions › curve_on_face › Curve on Face's held ends](../topics/feature-definitions.md#curve-on-faces-held-ends)
