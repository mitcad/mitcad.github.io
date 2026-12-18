# `joint_dof`

Tells how an occurrence can move in its parent component: whether it is grounded, which occurrences move with it, and its remaining degrees of freedom and motions.

A query of [Joints › Commands and queries](../topics/joints.md#commands-and-queries). Asked as `{"query": "joint_dof", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` |  |  |  |  | (uid, name or path) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

in its parent component: `occurrence`, `name`, `component`, `grounded`, `group` (the occurrences moving with it), `dof`, `mobile`, `motions` (none when grounded, all six without joints, its joint's with one, null with more), `joints` (`uid`, `name`, `kind`, `other`, `motions`)

## Also described in

- [BUILD: drags and travel limits](../topics/build-drags-and-travel-limits.md)
