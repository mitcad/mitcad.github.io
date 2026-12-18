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

as `set_component_parameters` with `occurrence`; the occurrence moves to the variant of those values

a name the model gave follows the values (`Cable box 60 (A)` with Width 80: `Cable box 80 (A)`); a name typed stays. In a design not saved yet a linked file is read from the folder its insert's `base` gave

## Also described in

- [A design with components cut to length offers its length too](../topics/a-design-with-components-cut-to-length-offers-its-length-too.md)
