# `build_mount_refresh`

Brings a mounted component's holes along after a later timeline step moved it: its linked points and holes move to the marker, so that they are cut where it is now. One undo step.

A command of [Mount Component](../topics/mount-component.md). Run as `{"cmd": "build_mount_refresh", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The mounted component (uid or name) |
| `set` | boolean |  | `false` | no | Every mount of its operation (build_mounts' operation) that is out of date, in the same undo step |

## Example

```json
{
  "cmd": "build_mount_refresh",
  "component": "Bracket"
}
```

## Result

component and, with set, refreshed (the components whose holes were moved). The build_mounts query says which mounts are out of date. model_reference {"section": "Mount Component"}.

`component`, with `set` also `refreshed` (the components whose holes were moved); its points and holes moved to the marker, one undo step `Bring the holes of <name> along`

## Also described in

- [Mount Component › Editing and keeping a mount up to date](../topics/mount-component.md#editing-and-keeping-a-mount-up-to-date)
- [Mount Component › Replace Component of a Build part or a mounted component](../topics/mount-component.md#replace-component-of-a-build-part-or-a-mounted-component)
