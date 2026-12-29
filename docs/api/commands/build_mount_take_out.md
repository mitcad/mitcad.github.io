# `build_mount_take_out`

Takes one mount out of the operation that made it with others (a Count set, a pattern's copies or one panel's series; build_mounts' operation): it becomes a mount of its own, with its place, joint, holes and screws as they are, edited by build_mount_edit alone. The others stay joined: without the first the next one leads them, a Count set without one from between (build_mounts' breaks_spacing) becomes a series of mounts at their own places, and one left alone is a single mount. Nothing is moved. One undo step.

A command of [Mount Component](../topics/mount-component.md). Run as `{"cmd": "build_mount_take_out", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The mounted component (uid or name) |

## Example

```json
{
  "cmd": "build_mount_take_out",
  "component": "Bracket"
}
```

## Result

component, rest (the components that stay), rest_kind (repeat, pattern or series; null for one alone). Refused in words for a component that is not mounted or is mounted on its own. model_reference {"section": "Mount Component"}.

`component`, `rest`, `rest_kind`; one undo step `Take <name> out of <n> mounts` ([The mounts of one operation](../topics/the-mounts-of-one-operation.md))

## Refusals and errors

- Refused in words for a component that is not mounted or is mounted on its own. model_reference {"section": "Mount Component"}.

## Also described in

- [The mounts of one operation](../topics/the-mounts-of-one-operation.md)
