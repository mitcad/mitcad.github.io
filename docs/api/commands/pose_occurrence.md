# `pose_occurrence`

Moves an occurrence that no joint, constraint or rigid group holds from where it is shown, for this session only: its pose. Its Assembly Pose turns on. Not saved, no undo step, no timeline feature; refused for a joined, grounded, patterned or linked occurrence.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "pose_occurrence", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `by` | array of array of number or object | mm or rad |  | yes | The motion in the design's coordinates: 3 or 4 rows of 4 numbers (a rotation and a translation in mm), or {"translation": [x, y, z] (mm, default 0), "rotation": {"axis": [x, y, z], "angle": a number in radians or a text with an angle unit ("90 deg"), right-handed}} (the rotation about an axis through the origin, applied first) |
| `occurrence` | string |  |  | yes | The occurrence: a path from the root ("O1/O3", "Hinge:1/Arm:1") or a uid or name |

## Example

```json
{
  "by": {
    "translation": [
      0,
      40,
      0
    ]
  },
  "cmd": "pose_occurrence",
  "occurrence": "Arm:1"
}
```

## Result

occurrence, assembly_pose {on, posed, joined}.

## Refusals and errors

- **A rotation's `angle`** is a number in radians or a text with an angle unit (`"90 deg"`, `"1.5 rad"`, `"45 deg * 2"`), evaluated once to radians and not kept as a parameter (it names none); a text without an angle unit (`"90"`) or of another quantity (`"90 mm"`) is refused.
- **A placement that cannot be read is refused naming its field** and the form it takes, in a command array after its `commands[N]:`: `transform: 3 or 4 rows of 4 numbers` (rows of another count or length), `transform.translation: 3 numbers in millimetres`, `transform.rotation: an object with axis and angle`, `transform.rotation.axis: 3 numbers, not all zero`, `transform.rotation.angle: a number in radians or an angle with its unit ("90 deg")` (after what is wrong with a text: no angle unit, not an angle, an unknown name), an unknown field by its name (``transform: unknown field `scale`; …``); `pose_occurrence`'s names `by`.
- Not saved, no undo step, no timeline feature; refused for a joined, grounded, patterned or linked occurrence.

## In the reference

| Command | Fields | Result |
|---|---|---|
| `create_component` | `name` (optional), `transform` (optional), `activate` (default true), `policy` (optional: a preset name or settings, Design policy) | `component`, `occurrence`, `name`; `placed_in`, `instead_of`, `placement_warning` when it went beside an active component that takes no components (Design policy) |
| `components_from_bodies` | `bodies` | `components`: `feature`, `component`, `name` |
| `activate_component` | `component` (uid or name; `C0` the root), `opening` (default false: one undo step; true: as the document opens, with no undo step and no new revision, so the document stays as modified as it was and nothing is recomputed; the application activates again the component a design read from a file stores as active, which checks it can still be active, and the root of an import) | `component`; with `opening` also `previous`, the component that was active |
| `rename_component` | `component`, `name` (unique); or `formula` instead of `name`: a text formula the name follows (Names by formulas) | `renamed_body`: `uid`, `name` of the body renamed with it, or null (always null with `formula`); with `formula` also `name` |
| `ground_occurrence` | `occurrence`, `grounded` (default true) |  |
| `set_occurrence_flexible` | `occurrence`, `flexible` (default true) | `flexible`; its component's joints move in its parent for it alone, and its free parts are placed there by the parent's joints alone ([Flexible subassemblies](../topics/joints.md#flexible-subassemblies)) |
| `set_occurrence_visible` | `occurrence`, `visible`, or `expression` (a condition; Bindings) |  |
| `set_occurrence_transform` | `occurrence`, `transform`, `capture` (default false) | `feature`: the capture, or null |
| `copy_occurrence` | `occurrence`, `transform` (optional) | `occurrence`, `name` |
| `paste_new` | `occurrence`, `transform` (optional) | `component`, `occurrence`, `name` |
| `delete_occurrence` | `occurrence` | `deleted`: features; `notices` for the cut-scope exclusions it dropped. What a joint that goes with it placed stays where it is, a move of it on the timeline taken into account |
| `insert_component` | `path` or `library` (Component libraries), `link` (default true), `transform`, `name`, `base` (directory of relative paths), `mount` (placed by a mount frame instead of `transform`, Mount frames), `parameters` (linked with options, Options of inserted components), `config` (with `path`, linked: a row of the design's configuration table, alone or with `parameters`; an unknown row is refused with the rows; not with `library`, whose row is `library.config`), `copy_into_project` (default false: a linked file outside the project copied into it first, Linked designs from outside the project) | `component`, `occurrence`, `name`, `bodies` (the new component's), `frames` (its mount frames: `name`, `kind`, `joint`, `pitch`, `cells`, `footprint`, `feature` (the joint origin), `occurrence`), `joint` and `joint_name` (a mount placement's, else null), `mount` (what the placement did, as `mount_preview` answers); with `parameters` also `moves` and `refused`; with `copy_into_project` also `copied` |
| `update_links` | `base` (optional) | `messages` |
| `reparent_occurrence` | `occurrence` (path from the root), `parent` (path; empty: the root), `with` (more paths of the same parent that go along) | see Moving an occurrence to another parent |

| Query | Fields | Result |
|---|---|---|
| `components` |  | `active`; `design_preset` (`hybrid`, `assembly`, `part` or null, Design presets of new and closed designs); `components` (the root first): `uid`, `name`, `created_by`, `link` (path), `library` (a library part's record, or null), `features`, `bodies`, `occurrences` (count), `policy` (Design policy); `occurrences`: the tree from the root, each `uid`, `name`, `path`, `component`, `transform` (rows, in the parent, at the marker), `world` (4x4 into the design; inside a flexible occurrence where it is for that one), `grounded`, `visible`, `children`; a flexible occurrence also `flexible` and `joint_values` ([Flexible subassemblies](../topics/joints.md#flexible-subassemblies)) |
| `instances` | `properties`, `hidden` (default false), `shown` (default false: only the placements the view shows, visible and, while something is isolated, in the isolation, not with `hidden`) | the bodies as placed: `path` (occurrence uids), `occurrence` (path name, empty for the root's), `component`, `component_name`, `body`, `name`, `visible`, `transform` (4x4); with `properties` the placed body's `volume`, `area`, `center`, `bbox` |

- An occurrence is given by its uid (`O3`), its name (`Plate:2`) or its path from the root (`Arm:1/Pin:2` or `O1/O4`: the last one).
- A `transform` is 3 or 4 rows of 4 numbers (a 4x4 matrix ends with `[0, 0, 0, 1]`), or `{"translation": [x, y, z], "rotation": {"axis": [x, y, z], "angle": a}}` (both optional; the rotation about the origin comes first). The same in `create_component`, `set_occurrence_transform`, `copy_occurrence`, `paste_new`, `insert_component`, `insert_board` and `pose_occurrence`'s `by`.
- **A rotation's `angle`** is a number in radians or a text with an angle unit (`"90 deg"`, `"1.5 rad"`, `"45 deg * 2"`), evaluated once to radians and not kept as a parameter (it names none); a text without an angle unit (`"90"`) or of another quantity (`"90 mm"`) is refused. `{"translation": [16, 0, 76.8], "rotation": {"axis": [0, 0, 1], "angle": "90 deg"}}` is the placement of `"angle": 1.5707963267948966`.
- **A placement that cannot be read is refused naming its field** and the form it takes, in a command array after its `commands[N]:`: `transform: 3 or 4 rows of 4 numbers` (rows of another count or length), `transform.translation: 3 numbers in millimetres`, `transform.rotation: an object with axis and angle`, `transform.rotation.axis: 3 numbers, not all zero`, `transform.rotation.angle: a number in radians or an angle with its unit ("90 deg")` (after what is wrong with a text: no angle unit, not an angle, an unknown name), an unknown field by its name (``transform: unknown field `scale`; …``); `pose_occurrence`'s names `by`.
- Each command is an undo step (`New Component Plate`, `Ground Plate:1`, `Hide Plate:1`, `Paste Plate:2`, `Paste New Plate (1)`, `Insert part.mitcad`, …); hiding, renaming and activating recompute nothing.
- **Renaming a component renames its body**: a component (not the root) with exactly one body at the marker whose name is still a default one (the generated `Body<n>`) gives the body its new name too, in the same undo step, unless another body already has that name. A body the user named is never renamed; once renamed with its component the body's name is no longer a default one, so later renames leave it. The reply's `renamed_body` names it (null when no body was renamed), so the application refreshes the browser and the timeline without asking again.
- The text report (`mitcad-cli info`) lists the components and the placed bodies.
- Design file (version 2 and later), when there are components: `root_component` (the root's name when renamed), `components` (`uid`, `name`, `created_by`, `link`), `occurrences` (`uid`, `component`, `parent`, `number`, `transform` rows unless the identity, `grounded`, `"visible": false`), `active_component`, and a feature's `component` when it is not the root. Files without them load with every feature in the root component.

## Also described in

- [Assembly Pose](../topics/assembly-pose.md)
