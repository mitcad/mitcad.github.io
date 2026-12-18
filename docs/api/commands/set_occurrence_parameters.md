# `set_occurrence_parameters`

Sets the values an occurrence of an inserted component keeps of its own: its source's user parameters marked per_occurrence (a label's text). The occurrence moves to the variant of its component in those values (one the design has, else a new one named after them); a component left without occurrences goes.

A command of [Options of inserted components](../topics/options-of-inserted-components.md). Run as `{"cmd": "set_occurrence_parameters", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: its uid (O3), name (Bracket:1) or path from the root (O1/O4) |
| `parameters` | object |  |  | yes | {per-occurrence option: an expression of this design's parameters or a number (a text as 'Shelf A'); true or false for a boolean}; null gives it the component's row's value |

## Example

```json
{
  "cmd": "set_occurrence_parameters",
  "occurrence": "Cable box:2",
  "parameters": {
    "Label": "'Shelf A'"
  }
}
```

## Result

as set_component_parameters' with occurrence.

as `set_component_parameters` with `occurrence`: the occurrence moves to the variant of those values

## In the reference

- **Options belong to the component.** All of its occurrences share them; a second configuration is a second component (both use one source). `set_component_parameters` with `occurrence` moves that occurrence to the component of the new values (one the design has, else a new one), and a component left without occurrences goes; without it, the component's variants change too. A source that keeps values per occurrence (`per_occurrence` user parameters) takes them with `set_occurrence_parameters`.

## Also described in

- [Options of inserted components](../topics/options-of-inserted-components.md)
- [A whole design linked with its components › Options of a linked tree](../topics/a-whole-design-linked-with-its-components.md#options-of-a-linked-tree)
