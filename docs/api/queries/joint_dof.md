# `joint_dof`

Tells how an occurrence can move in its parent component: whether it is grounded, which occurrences move with it, and its remaining degrees of freedom and motions.

A query of [Joints › Joint commands and queries](../topics/joints.md#joint-commands-and-queries). Asked as `{"query": "joint_dof", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` |  |  |  |  | (uid, name or path) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "occurrence": "O1",
  "query": "joint_dof"
}
```

## Result

in its parent component: `occurrence`, `name`, `component`, `grounded`, `group` (the occurrences moving with it), `dof`, `mobile`, `motions` (none when grounded, all six without joints, its joint's with one, null with more), `joints` (`uid`, `name`, `kind`, `other` (the other side's path name, the component's name for its own geometry), `motions`), `held` (why a part BUILD placed does not drag, in words; null otherwise). Refused in words where the timeline marker is before the pattern that places the occurrence, or that pattern has no result, and where the component's joints cannot be analysed

## Refusals and errors

- Refused in words where the timeline marker is before the pattern that places the occurrence, or that pattern has no result, and where the component's joints cannot be analysed

## Also described in

- [BUILD: profile assemblies › Drags and travel limits](../topics/build-profile-assemblies.md#drags-and-travel-limits)
