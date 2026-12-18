# `build_mount_dissolve`

Dissolves a mount: the mounted component's Build record is dropped and everything the mount made is kept as it is (the component's joint, the linked points, the holes, the screws, washers and nuts as fasteners of their own), so that each can be edited on its own; Mount Component no longer edits them and build_mount_edit refuses the component. A mount of a repeated set dissolves the whole set. One undo step.

A command of [Mount Component](../topics/mount-component.md). Run as `{"cmd": "build_mount_dissolve", …}`.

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

`component`, `dissolved` (the components whose mounts were dissolved), `features` (the features the mounts made, kept: joints, points, holes, the hardware's derived parts and joints), `hardware`; one undo step `Dissolve the mount of <name>` ([A mount dissolved or removed](../topics/mount-component.md#a-mount-dissolved-or-removed))

## Refusals and errors

- Dissolves a mount: the mounted component's Build record is dropped and everything the mount made is kept as it is (the component's joint, the linked points, the holes, the screws, washers and nuts as fasteners of their own), so that each can be edited on its own; Mount Component no longer edits them and build_mount_edit refuses the component.
- Refused in words for a component that is not mounted. model_reference {"section": "Mount Component"}.

## Also described in

- [Mount Component › A mount dissolved or removed](../topics/mount-component.md#a-mount-dissolved-or-removed)
- [Mount Component: a shaft into a hole](../topics/mount-component-a-shaft-into-a-hole.md)
