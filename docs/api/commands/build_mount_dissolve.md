# `build_mount_dissolve`

Dissolves a mount: the mounted component's Build record is dropped and everything the mount made is kept as it is (the component's joint, the linked points, the holes, the screws, washers and nuts as fasteners of their own), so that each can be edited on its own; Mount Component no longer edits them and build_mount_edit refuses the component. A mount of a repeated set dissolves the whole set. One undo step.

A command of [Mount Component: a mount dissolved](../topics/mount-component-a-mount-dissolved.md). Run as `{"cmd": "build_mount_dissolve", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The mounted component (uid or name) |

## Example

```json
{
  "cmd": "build_mount_dissolve",
  "component": "Bracket"
}
```

## Result

component, dissolved (the components), features (those kept), hardware. Refused in words for a component that is not mounted. model_reference {"section": "Mount Component"}.

## Refusals and errors

- Refused in words for a component that is not mounted (`Bracket is not mounted by Mount Component: there is no mount to dissolve`).
- Afterwards `build_mounts` no longer lists it and `build_mount_edit` refuses it (`Bracket is no mounted component`).
- Refused in words for a component that is not mounted (`Bracket is not mounted by Mount Component: there is no mount to remove`).
- Dissolves a mount: the mounted component's Build record is dropped and everything the mount made is kept as it is (the component's joint, the linked points, the holes, the screws, washers and nuts as fasteners of their own), so that each can be edited on its own; Mount Component no longer edits them and build_mount_edit refuses the component.
- Refused in words for a component that is not mounted. model_reference {"section": "Mount Component"}.

## In the reference

Additions to [Mount Component](../topics/mount-component.md). The timeline shows a mount as one cell that Mount Component edits; a mount edit writes over its joint, points and holes and makes its screws again, so an application that edits one of them on its own dissolves the mount first.

- **`build_mount_dissolve`** `{"component": "Bracket"}` (uid or name): the mounted component's Build record (role `mounted`, its `adds` and `mount`) is dropped and everything the mount made is kept as it is: the component's occurrence and its joint, the linked points, the holes, and the screws, washers and nuts, each still a Build fastener of its own but no longer added by the mount (`added_by` cleared). Nothing in the timeline changes. One undo step, `Dissolve the mount of Bracket`. The mounts of a repeated set are edited as one set, so a mount of a set dissolves the whole set. Result: `component`, `dissolved` (the components whose mounts were dissolved), `features` (the features the mounts made, kept: joints, points, holes, the hardware's derived parts and joints) and `hardware`. Refused in words for a component that is not mounted (`Bracket is not mounted by Mount Component: there is no mount to dissolve`). Afterwards `build_mounts` no longer lists it and `build_mount_edit` refuses it (`Bracket is no mounted component`).
- **`build_mounts`** lists with each mount, for the timeline's cell and its list, `hardware`: each part the mount added with its `component`, `name`, `part` (its derived part) and `joint` (the joint that places it), and `set`, the lead of the repeated set it is in (null for none).
- The timeline's cell is a container for what one mount did: `build_mounts` also lists with each mount `setup`, the mounted component's mount setup frames (its `mount:<frame>` joint origins, `build_mount_setup`'s or carried by a copy, in the component or a component placed in it, `F12`), and `component_features`, for a mount that made its component (`copied`: true for a copy `build_mount`'s `copy`, a repeat or a pattern pasted), the copy's own features: the run of its features right before the mount's own first feature in the timeline (its plate, its Base), without the setup frames; empty for a component mounted itself, whose own features are not the mount's. A setup is listed in one mount only, the component's earliest in the timeline (a setup several mounts share is in the first's), and none of these is one of a mount's own features; a setup with no mount is in no list. The record keeps `copied` (a Build record's field, written by the mount that pasted the copy, cleared when Replace moves the record to another component). Nothing here changes the design: `build_mount_remove` and `build_mount_dissolve` leave these features as they are (a removed copy's mount leaves the copy, its features and its setup in the design, unmounted), and they are in no list again.
- **`build_mount_remove`** `{"component": "Bracket"}` (uid or name), the timeline cell's Delete: the mount goes and its component stays. Its joint, its linked points, the holes it cut into the profile and its screws, washers and nuts (as `build_remove` takes a part: its derived part and joint) go, with the features that depend on them; the component stays where the mount put it (its occurrence held there), without a Build record. A mount of a repeated set is removed for the whole set. One undo step, `Remove the mount of Bracket`, which brings everything back. Result: `component`, `unmounted` (the components) and `removed`: `features`, `components` (the hardware). Refused in words for a component that is not mounted (`Bracket is not mounted by Mount Component: there is no mount to remove`).

## Also described in

- [Mount Component: a shaft into a hole › `build_mount_shaft`](../topics/mount-component-a-shaft-into-a-hole.md#build_mount_shaft)
