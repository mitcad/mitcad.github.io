# `restore_mass_properties`

Takes the mass override of a body, a component's definition or an occurrence away (Restore Automatic): the calculated values from the current geometry and materials, or an override above it, count again; the material assignments are untouched. One undo step, none when it had none.

A command of [Mass property overrides](../topics/mass-property-overrides.md). Run as `{"cmd": "restore_mass_properties", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` | string |  |  | no | A body (F2.b0): its override counts wherever it is placed, or only at `occurrence` when that is given |
| `component` | string |  |  | no | A placed component by uid (C2) or name: its definition's override, for every occurrence of it with all it holds |
| `occurrence` | string |  |  | no | An occurrence path by uids (O1/O4) or names (Arm:1): that occurrence's own override, or with `body` the body's at that placement |

## Example

```json
{
  "cmd": "restore_mass_properties",
  "component": "Battery"
}
```

## Result

target (with name), changed.

`target`, `changed`; undo step `Restore Mass Properties of <name>`, none without an override
