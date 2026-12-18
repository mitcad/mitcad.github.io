# `set_component_parameters`

Sets an inserted (library or linked) component's options, in all its occurrences (and its variants, which differ only in values kept per occurrence), or with occurrence in that one only: it moves to the component of those values, one the design has or a new one, and a component left without occurrences goes.

A command of [Options of inserted components](../topics/options-of-inserted-components.md). Run as `{"cmd": "set_component_parameters", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | no | The component: its uid (C2; C0 the root) or name |
| `config` | string |  |  | no | Another configuration row to start from (not for a BUILD part: build_edit sets its row) |
| `occurrence` | string |  |  | no | One occurrence of the component only (uid, name or path); component may then be left out |
| `parameters` | object |  | `{}` | no | {option: an expression of this design's parameters or a number; true or false for a boolean option}; null removes the component's own value, so the configuration row's holds |

## Example

```json
{
  "cmd": "set_component_parameters",
  "component": "Shelf board",
  "parameters": {
    "holes": null,
    "length": "600 mm"
  }
}
```

```json
{
  "cmd": "set_component_parameters",
  "occurrence": "Shelf board:2",
  "parameters": {
    "length": "800 mm"
  }
}
```

## Result

component, name, part, moves, refused and its options as the library_parts query gives them; with occurrence also occurrence, reused and removed.

`component`, `name`, `part`, `moves`, `refused` and the component's options as `library_parts` gives them; undo step `Change Options of Shelf board`

that occurrence moves to the component of the new values (one the design has, else a new one) and a component left without occurrences goes: also `occurrence`, `reused`, `removed`. Without it, variants change too

a name the model gave follows the values (`Cable box 60 (A)` with Width 80: `Cable box 80 (A)`); a name typed stays. In a design not saved yet a linked file is read from the folder its insert's `base` gave

## Refusals and errors

- When a bound value breaks a rule, the part fails with the rule (`the rule Black is short: …`): the component has the error status of a failed feature, the answers give it as `refused` (`rule`, `message`, `text`), and the design's own change (`set_parameter` of the bound parameter) goes through.
- `component`, `name`, `part`, `moves`, `refused` and the component's options as `library_parts` gives them; undo step `Change Options of Shelf board`
- Result: component, name, part, moves, refused and its options as the library_parts query gives them; with occurrence also occurrence, reused and removed.

## In the reference

- **The source's rules hold.** A **bound** value (its expression names this design's parameters, or it is one) is never moved; a **constant** is. The cascade runs when the options are set (insert, `set_component_parameters`, `update_library_parts`, `update_links`): the constants it moves are written into the part and listed in `moves` (`option`, `from`, `to`, `from_expression`, `to_expression`, `rule`, `text`: `Length 1500 mm → 1000 mm: Black is short`). When a bound value breaks a rule, the part fails with the rule (`the rule Black is short: …`): the component has the error status of a failed feature, the answers give it as `refused` (`rule`, `message`, `text`), and the design's own change (`set_parameter` of the bound parameter) goes through. A constant that a later change of a bound value no longer allows is moved in the evaluation, with a warning on the part.

**A part's rows.** The `configure` query with `component` also gives the rows a derived part may take, for its edit panel: `rows` (the source's configuration rows' names, in the table's order; empty for a source without rows), `config` (the part's own row, null when it takes the source's default) and `default_row` (that default, null without rows). A BUILD part changes its row with `build_edit`'s `config`, another component with `set_component_parameters`' `config`. It also gives `closed`: whether the source's table is closed, so that the edit panel offers an open table's options beside its rows (a part cut to length's L beside its stock rows) and a closed table's by its rows only, but for its `open` options, which the answer lists and the panel offers beside the rows. `rows_by_options` tells that the options' values choose the row, as the design's `configure` answer does: Edit Options then offers no row chooser beside the options.

## Also described in

- [A design with components cut to length offers its length too](../topics/a-design-with-components-cut-to-length-offers-its-length-too.md)
- [One part of a library design inserted alone](../topics/one-part-of-a-library-design-inserted-alone.md)
- [Punch: forms of components and vertices as points](../topics/punch-forms-of-components-and-vertices-as-points.md)
- [Lines of linked designs read again in an edit](../topics/lines-of-linked-designs-read-again-in-an-edit.md)
- [Save targets with a shared source: tests and a bound parameter in Save Component as Design](../topics/save-targets-with-a-shared-source-tests-and-a-bound-parameter-in-save-component-as-design.md)
- [A design without components linked in a row keeps its sketches](../topics/a-design-without-components-linked-in-a-row-keeps-its-sketches.md)
- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
- [Options of inserted components](../topics/options-of-inserted-components.md)
- [BUILD: a part's automatic name](../topics/build-a-parts-automatic-name.md)
- [A whole design linked with its components](../topics/a-whole-design-linked-with-its-components.md)
- [Library designs of several parts](../topics/library-designs-of-several-parts.md)
- [Joints of library parts with options and between parts](../topics/joints-of-library-parts-with-options-and-between-parts.md)
