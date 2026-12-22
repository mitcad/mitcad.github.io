# `set_policy`

Sets a component's design policy: a preset first, then settings changed (the others stay).

A command of [Design policy](../topics/design-policy.md). Run as `{"cmd": "set_policy", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | no | The component: its uid (C2; C0 the root) or name |
| `policy` | object |  |  | no | Settings to change, each true or false: sketches, features, components, attach_to_others, attachments_from_others, first_sketch_attaches, first_sketch_attachments_from_others, reference_others, references_from_others; and movement, how its components may be moved and kept moved: free (default), joints (only along their joints, assembly constraints and rigid groups) or play (no kept moves, poses only) |
| `preset` | one of `hybrid`, `defaults`, `part`, `assembly` |  |  | no | A preset applied first (defaults is hybrid) |

## Example

```json
{
  "cmd": "set_policy",
  "preset": "part"
}
```

```json
{
  "cmd": "set_policy",
  "component": "C0",
  "policy": {
    "components": true,
    "reference_others": false
  }
}
```

## Result

component, policy.

`component`, `policy`

## In the reference

`set_policy` is one undo step named `Policy of <name>` that recomputes nothing.

Violations list each object once per setting: for containment the objects directly in the owner (not the whole subtree), for attachments and references the consumer sketch or feature (not each projected edge), with the owners on the other side. The `components` query includes each component's `policy`, and the design file stores `root_policy` and a component's `policy` when they are not the general defaults (missing settings are their general default, true; a stored policy has every setting, except in an older file the two first-sketch settings, which then read as on). The application leaves denied geometry out of sketch-plane picking and its hover highlight (app/COMMANDS.md, "Design policy"). `set_policy` is an MCP model command and the three queries are MCP read-only queries.

## Also described in

- [Design policy](../topics/design-policy.md)
- [Design policy › Design presets of new and closed designs](../topics/design-policy.md#design-presets-of-new-and-closed-designs)
- [Design policy › A project's design policy and own presets](../topics/design-policy.md#a-projects-design-policy-and-own-presets)
- [Drawing Only designs](../topics/drawing-only-designs.md)
- [Save targets with a shared source](../topics/save-targets-with-a-shared-source.md)
- [Movement levels of components](../topics/movement-levels-of-components.md)
