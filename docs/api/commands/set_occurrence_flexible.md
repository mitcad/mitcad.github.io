# `set_occurrence_flexible`

Makes an occurrence flexible (its component's joints move in its parent for it alone) or rigid.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "set_occurrence_flexible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: its uid (O3), name (Bracket:1) or path from the root (O1/O4) |
| `flexible` | boolean |  | `true` | no | true flexible, false rigid |

## Example

```json
{
  "cmd": "set_occurrence_flexible",
  "occurrence": "Hinge:1"
}
```

## Result

flexible.

`flexible`; its component's joints move in its parent for it alone, and its free parts are placed there by the parent's joints alone ([Flexible subassemblies](../topics/joints.md#flexible-subassemblies))

`flexible`; one undo step `Make Hinge:1 Flexible` (`… Rigid`), none when nothing changes

## In the reference

```json
{"cmd": "set_occurrence_flexible", "occurrence": "Hinge:1"}
{"cmd": "drive_joint", "joint": "Joint1", "occurrence": "Hinge:1", "values": {"rz": "90 deg"}}
{"cmd": "drag_occurrence", "occurrence": "Hinge:1/Arm:1", "point": [50, 0, 0], "target": [0, 50, 0]}
```

## Also described in

- [Joints › Flexible subassemblies](../topics/joints.md#flexible-subassemblies)
- [A new linked subassembly starts Flexible](../topics/a-new-linked-subassembly-starts-flexible.md)
- [A whole design linked with its components](../topics/a-whole-design-linked-with-its-components.md)
- [Joints inside a library design](../topics/joints-inside-a-library-design.md)
