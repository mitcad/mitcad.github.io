# Joints and motion links named after their type

A new Joint is named `Joint<n>` and a new Motion Link `MotionLink<n>` unless the command asks for a name by type. `add_feature`, `add_joint` and `add_motion_link` take **`name_by_kind`** (default false): without a `name`, a Joint is named after its kind and a Motion Link after its coupling, with a number:

| Feature | Type | Word |
|---|---|---|
| Joint | `rigid`, `revolute`, `slider`, `cylindrical`, `pin_slot`, `planar`, `ball` | `Rigid`, `Revolute`, `Slider`, `Cylindrical`, `PinSlot`, `Planar`, `Ball` |
| Motion Link | `gear`, `rack_pinion`, `screw`, `ratio`, `cam` | `Gears`, `RackPinion`, `Screw`, `Ratio`, `Cam` |

The number is counted per word as default names are per type: one more than the features of that word, the next when a feature has that name (`Revolute1`, `Revolute2`, then `Rigid1` for a rigid joint). Gear couplings are `Gears`, since `Gear<n>` is the Gear feature's default name. A `name` given wins; on other features `name_by_kind` does nothing.

`edit_feature` takes **`follow_kind`** (default false): when the edit changes a Joint's kind or a Motion Link's coupling and its name is automatic (`Joint<n>`, `MotionLink<n>`, or the old type's word and a number), it is renamed after the new type in the edit's undo step (the step is `Edit Rigid1`). The word is replaced and the number kept when that name is free (`Revolute1` → `Rigid1`, `Joint3` → `Rigid3`); else the new word's next name (`Rigid2` while `Rigid1` exists). A name the user gave (`Hinge`, or a word that is not the old type's) stays; an edit that keeps the type renames nothing. The preview's `add_feature` and `edit_feature` take both fields and leave the names as they are.

```json
{"cmd": "add_joint", "kind": "revolute", "a": {"occurrence": "Arm:1", "geometry": "z"},
 "b": {"geometry": "z"}, "name_by_kind": true}
→ {"uid": "F12", "name": "Revolute1", …}
{"cmd": "edit_feature", "uid": "F12", "def": {"type": "joint", "kind": "rigid", …},
 "follow_kind": true}
```

Without the fields every name is as before: the CLI, scripts and saved designs keep `Joint<n>` and `MotionLink<n>`. The application sends them from Preferences › Assembly (app/COMMANDS.md, "Joints and motion links named after their type"). A joint BUILD placed a part with keeps BUILD's name `<part> on <target>`: a new BUILD joint named `Joint<n>` or by its kind takes it, and a kind edit with `follow_kind` does not rename it.
