# `set_occurrence_flexible`

Makes an occurrence flexible (its component's joints move in its parent for it alone) or rigid.

A command of [Flexible subassemblies › Making an occurrence flexible](../topics/flexible-subassemblies.md#making-an-occurrence-flexible). Run as `{"cmd": "set_occurrence_flexible", …}`.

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

`flexible`; its component's joints move in its parent for it alone, and its free parts are placed there by the parent's joints alone; one undo step `Make Hinge:1 Flexible` (`Make Hinge:1 Rigid`), none when nothing changes

## In the reference

```json
{"cmd": "set_occurrence_flexible", "occurrence": "Hinge:1"}
```

Driving and dragging inside it: `drive_joint` and `drag_occurrence` with `occurrence` ([Joint commands and queries](../topics/joints.md#joint-commands-and-queries), [Joint drags](../topics/joints.md#drags-start-where-the-components-are-shown)).

## Also described in

- [Components and occurrences](../topics/components-and-occurrences.md)
- [Joints › Joints in library designs](../topics/joints.md#joints-in-library-designs)
- [Flexible subassemblies › Making an occurrence flexible](../topics/flexible-subassemblies.md#making-an-occurrence-flexible)
- [A whole design linked with its components](../topics/a-whole-design-linked-with-its-components.md)
- [A whole design linked with its components › A new linked subassembly starts Flexible](../topics/a-whole-design-linked-with-its-components.md#a-new-linked-subassembly-starts-flexible)
