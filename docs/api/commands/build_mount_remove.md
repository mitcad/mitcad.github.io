# `build_mount_remove`

Removes a mount and keeps its component: everything the mount made goes (the joint that placed the component, the linked points, the holes cut into the profile, the screws, washers and nuts), with the features that depend on them; the component stays where it was, unmounted. A mount of a repeated set is removed for the whole set. One undo step.

A command of [Mount Component](../topics/mount-component.md). Run as `{"cmd": "build_mount_remove", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The mounted component (uid or name) |

## Example

```json
{
  "cmd": "build_mount_remove",
  "component": "Bracket"
}
```

## Result

component, unmounted (the components), removed {features, components}. Refused in words for a component that is not mounted. model_reference {"section": "Mount Component"}.

`component`, `unmounted` (the components), `removed`: `features`, `components` (the hardware); one undo step `Remove the mount of <name>`

## Refusals and errors

- Refused in words for a component that is not mounted. model_reference {"section": "Mount Component"}.

## Also described in

- [Mount Component › A mount dissolved or removed](../topics/mount-component.md#a-mount-dissolved-or-removed)
- [Mount Component: a shaft into a hole](../topics/mount-component-a-shaft-into-a-hole.md)
