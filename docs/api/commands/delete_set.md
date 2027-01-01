# `delete_set`

Deletes components, bodies, features and Build operations together in one undo step, or nothing when one of them cannot be deleted here. A Build part goes with its caps, screws and holes, a mounted component with its mount, a feature with the features that use it; a Build operation (an id of the build_operations query) goes with what its tool made and leaves the parts it worked on. Nothing is deleted twice.

A command of [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands). Run as `{"cmd": "delete_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` | array of string |  |  | no | Bodies, taken out by a Remove Body feature |
| `components` | array of string |  |  | no | Occurrences (path, uid or name) |
| `features` | array of string |  |  | no | Features, with those that use them |
| `operations` | array of string |  |  | no | Build operations, by the ids of build_operations |

## Example

```json
{
  "cmd": "delete_set",
  "components": [
    "O4"
  ],
  "operations": [
    "mount:C7"
  ]
}
```

## Result

delete, along (what went with them and why), stays (parts changed by it), components, features, notices. The delete_set_plan query tells the same first. model_reference {"section": "Deleting Build operations"}.

## Refusals and errors

- **A rotation's `angle`** is a number in radians or a text with an angle unit (`"90 deg"`, `"1.5 rad"`, `"45 deg * 2"`), evaluated once to radians and not kept as a parameter (it names none); a text without an angle unit (`"90"`) or of another quantity (`"90 mm"`) is refused.
- **A placement that cannot be read is refused naming its field** and the form it takes, in a command array after its `commands[N]:`: `transform: 3 or 4 rows of 4 numbers` (rows of another count or length), `transform.translation: 3 numbers in millimeters`, `transform.rotation: an object with axis and angle`, `transform.rotation.axis: 3 numbers, not all zero`, `transform.rotation.angle: a number in radians or an angle with its unit ("90 deg")` (after what is wrong with a text: no angle unit, not an angle, an unknown name), an unknown field by its name (``transform: unknown field `scale`; …``); `pose_occurrence`'s names `by`.
- Refused: a grounded occurrence (`Plate:2 is grounded`), one a timeline feature before the marker places (`Plate:2 is placed by Move1 in the timeline; capture the position instead, or edit that feature`), one held in a rigid group with a grounded one (`Plate:2 is in a rigid group with Base:1, which is grounded`) and a part of a linked design.
- With `capture` a grounded occurrence and a part of a linked design are refused too.
- Refused, with nothing changed:
- A part of a linked design is grounded as the design grounds it: refused.
- **Deleting.** `delete_occurrence` refuses a copy a Pattern at Points made (`edit or delete the Pattern at Points feature to remove its copies`) and an occurrence inside a linked component.

## In the reference

- An occurrence is given by its uid (`O3`), its name (`Plate:2`) or its path from the root (`Arm:1/Pin:2` or `O1/O4`: the last one).
- A `transform` is 3 or 4 rows of 4 numbers (a 4x4 matrix ends with `[0, 0, 0, 1]`), or `{"translation": [x, y, z], "rotation": {"axis": [x, y, z], "angle": a}}` (both optional; the rotation about the origin comes first). The same in `create_component`, `set_occurrence_transform`, `copy_occurrence`, `paste_new`, `insert_component`, `insert_board` and `pose_occurrence`'s `by`.
- **A rotation's `angle`** is a number in radians or a text with an angle unit (`"90 deg"`, `"1.5 rad"`, `"45 deg * 2"`), evaluated once to radians and not kept as a parameter (it names none); a text without an angle unit (`"90"`) or of another quantity (`"90 mm"`) is refused. `{"translation": [16, 0, 76.8], "rotation": {"axis": [0, 0, 1], "angle": "90 deg"}}` is the placement of `"angle": 1.5707963267948966`.
- **A placement that cannot be read is refused naming its field** and the form it takes, in a command array after its `commands[N]:`: `transform: 3 or 4 rows of 4 numbers` (rows of another count or length), `transform.translation: 3 numbers in millimeters`, `transform.rotation: an object with axis and angle`, `transform.rotation.axis: 3 numbers, not all zero`, `transform.rotation.angle: a number in radians or an angle with its unit ("90 deg")` (after what is wrong with a text: no angle unit, not an angle, an unknown name), an unknown field by its name (``transform: unknown field `scale`; …``); `pose_occurrence`'s names `by`.
- **Placing by `set_occurrence_transform`.** Without `capture` it sets the occurrence's own placement, one undo step (`Move Plate:1`); the occurrences a rigid group holds with it move along by the same motion. Refused: a grounded occurrence (`Plate:2 is grounded`), one a timeline feature before the marker places (`Plate:2 is placed by Move1 in the timeline; capture the position instead, or edit that feature`), one held in a rigid group with a grounded one (`Plate:2 is in a rigid group with Base:1, which is grounded`) and a part of a linked design. With `capture` a grounded occurrence and a part of a linked design are refused too.
- **Keeping a Move as the placement.** `fold_occurrence_move` (the application's Keep as Placement) deletes a `move_occurrence` feature and makes the place it gives each of its occurrences the occurrence's own placement, all of them or none, in one undo step. Nothing moves: the features after the Move find the occurrences where it put them, and a free part that a flexible occurrence keeps at a place of its own stays there. The parameters the Move owned go with it, as when it is deleted. Refused, with nothing changed:
  - an occurrence another feature before the marker places too (`Lid:1 is placed by Move2 too; …`: a Move, a captured position, a pattern's copy), a grounded one, a part of a linked design and one posed for the session (`Lid:1 is posed; reset its pose first`);
  - a feature before the Move that uses where an occurrence is, since it would see it moved (`features before Move1 use where Lid:1 is: Joint1. …`): a joint, constraint set or rigid group of it, a cut that can reach from one component into another, geometry linked between it and another component, a pattern of components it is in. What is built inside the moved component from its own geometry goes with it and does not count, and neither does a suppressed feature;
  - a Move that is suppressed, after the timeline marker or without a result, one another feature refers to, and any other feature.
- **Grounding.** `ground_occurrence` grounds an occurrence where it is (joints and drags do not move it), or frees it: `Ground Plate:1`, `Unground Plate:1`; nothing when it is so already. A part of a linked design is grounded as the design grounds it: refused.
- **Copies.** `copy_occurrence` and `paste_new` go into the active component (`Paste Plate:2`, `Paste New Plate (1)`). A copy of a flexible occurrence is flexible, with its own joint values. What the copied features refer to in other components follows as [Links between components](../topics/component-links-in-copies-and-moves.md) says.
- **Deleting.** `delete_occurrence` refuses a copy a Pattern at Points made (`edit or delete the Pattern at Points feature to remove its copies`) and an occurrence inside a linked component.
- **What stays when a joint goes.** A joint, a rigid group or a constraint set that goes with something else places nothing any more: with a component it is on (`delete_occurrence`, `build_remove`), with a feature its geometry is of (`delete_feature` with `dependents`), with either in `delete_set`, with a mount (`build_mount_remove`), or with a member that an edit of a spacing set or a timber frame takes away (`build_edit`). What it placed stays where it is; the members that such an edit keeps go where it lays them out.
  - **With what is joined to it.** So do the components that other joints, rigid groups, constraints and motion links join to what it placed, however many joints away. Each takes the place it is at as its own transform, in the same undo step, so that the joints that are left hold and move nothing. A grounded component and a copy that a pattern places stay by themselves, and nothing is followed through them.
  - **Parts of a flexible subassembly.** A part of a flexible occurrence that a joint of the assembly placed keeps its place as that occurrence's own placement of it, and what is joined to that part stays with it, also when the flexible occurrence is grounded.
  - **A joint deleted itself** (its own `uid` in `delete_feature` or `delete_set`) lets what it placed go back where it was placed.
  - **A joint left broken** by an update of a linked file or a library part, or by other options, keeps everything in place the same way ([Linked faces followed on a reread](../topics/linked-faces-followed-on-a-reread.md)).

## Also described in

- [What deleting several features takes](../topics/what-deleting-several-features-takes.md)
- [Deleting Build operations](../topics/deleting-build-operations.md)
