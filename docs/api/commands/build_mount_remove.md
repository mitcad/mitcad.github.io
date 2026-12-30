# `build_mount_remove`

Removes a mount and keeps its component: everything the mount made goes (the joint that placed the component, the linked points, the holes cut into the profile, the screws, washers and nuts), with the features that depend on them; the component stays where it was, unmounted. With set false that mount alone, the others of its set staying joined; with set true every mount of its operation; left out: it and the mounts of its repeated or patterned set. One undo step.

A command of [Mount Component](../topics/mount-component.md). Run as `{"cmd": "build_mount_remove", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The mounted component (uid or name) |
| `set` | boolean |  |  | no | true: every mount of its operation (build_mounts' operation); false: this mount alone; left out: this mount with those of its repeated or patterned set, one of a series alone |

## Example

```json
{
  "cmd": "build_mount_remove",
  "component": "Bracket"
}
```

```json
{
  "cmd": "build_mount_remove",
  "component": "Bracket",
  "set": true
}
```

## Result

component, unmounted (the components), removed {features, components}. Refused in words for a component that is not mounted. model_reference {"section": "Mount Component"}.

`component`, `unmounted` (the components), `removed`: `features`, `components` (the hardware); one undo step `Remove the mount of <name>`

## Refusals and errors

- Refused in words for a component that is not mounted. model_reference {"section": "Mount Component"}.

## Also described in

- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
- [Mount Component › A mount dissolved or removed](../topics/mount-component.md#a-mount-dissolved-or-removed)
- [Mount Component: a shaft into a hole](../topics/mount-component-a-shaft-into-a-hole.md)
- [The mounts of one operation](../topics/the-mounts-of-one-operation.md)
