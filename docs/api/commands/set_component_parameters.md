# `set_component_parameters`

Sets an inserted (library or linked) component's options, in all its occurrences (and its variants, which differ only in values kept per occurrence), or with occurrence in that one only: it moves to the component of those values, one the design has or a new one, and a component left without occurrences goes.

A command of [Options of inserted components](../topics/options-of-inserted-components.md). Run as `{"cmd": "set_component_parameters", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | no | The component: its uid (C2; C0 the root) or name |
| `config` | string |  |  | no | Another configuration row to start from (not for a BUILD part: build_edit sets its row) |
| `modeled_threads` | boolean |  |  | no | A library component's threads modeled (true) or thread data only (false); left out: as they are. For a component whose configure answer has modeled_threads other than null |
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

```json
{
  "cmd": "set_component_parameters",
  "component": "ISO 4762 M6x20",
  "modeled_threads": true
}
```

## Result

component, name, part, moves, refused and its options as the library_parts query gives them; with occurrence also occurrence, reused and removed.

`component`, `name`, `part`, `moves`, `refused` and the component's options as `library_parts` gives them; with its threads modeled `cosmetic_threads` and `cosmetic_threads_message`; with `occurrence` also `occurrence`, `reused`, `removed`. Undo step `Change Options of Shelf board`

## Refusals and errors

- When a bound value breaks a rule, the part fails with the rule (`the rule Black is short: …`): the component has the error status of a failed feature, the answers give it as `refused` (`rule`, `message`, `text`), and the design's own change (`set_parameter` of the bound parameter) goes through.
- **The `configure` query of a component.** With `component` (an inserted component, a BUILD part or a design linked with its components and options) and optional `parameters` (values to try, by option, as `set_component_parameters` takes them) and `config` (a row to try instead of its own; an unknown row is refused with the rows), the `configure` query answers as for the design ([Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries): `options`, `row`, `rows_by_options`, `designation_values`, `moves`, `refused`, `problems`, `warnings`) for that component's source with its values, and `designation`, `parameters` (its values as written) and `error` (as `library_parts` gives them); its bound options are `driven` and have `bound` true and `parameter` (the expression).
- `component` (an inserted component with options), or `occurrence` (uid, name or path; `component` may then be left out, and an occurrence of another component than the one given is refused, with nothing changed); `parameters` ({option: expression or number, or `true`/`false` for 1/0; null removes the component's own value, so that the row's holds, and is no error when there is none}); `config` (another row to start from; not for a BUILD part, whose row is `build_edit`'s); `modeled_threads` (a library component's threads modeled or not, [Modeled Threads](../topics/modeled-threads-of-a-library-component.md); left out: as they are)
- `component`, `name`, `part`, `moves`, `refused` and the component's options as `library_parts` gives them; with its threads modeled `cosmetic_threads` and `cosmetic_threads_message`; with `occurrence` also `occurrence`, `reused`, `removed`.
- Result: component, name, part, moves, refused and its options as the library_parts query gives them; with occurrence also occurrence, reused and removed.

## In the reference

- **Options belong to the component.** All of its occurrences share them; a second configuration is a second component (both use one source). `set_component_parameters` with `occurrence` moves that occurrence to the component of the new values (one the design has, else a new one), and a component left without occurrences goes; without it, the component's variants change too. A component made this way for one occurrence of a linked design, and those inside it, have their origins hidden or shown (`set_folder_visible` with `origins`) as those they came from; one the design has keeps its own setting. The stored properties of the component it came from are given to a component made this way, not to one the design has. A source that keeps values per occurrence (`per_occurrence` user parameters) takes them with `set_occurrence_parameters`.
- **The source's rules hold.** A **bound** value (its expression names this design's parameters, or it is one) is never moved; a **constant** is. The cascade runs when the options are set (insert, `set_component_parameters`, `update_library_parts`, `update_links`): the constants it moves are written into the part and listed in `moves` (`option`, `from`, `to`, `from_expression`, `to_expression`, `rule`, `text`: `Length 1500 mm → 1000 mm: Black is short`). When a bound value breaks a rule, the part fails with the rule (`the rule Black is short: …`): the component has the error status of a failed feature, the answers give it as `refused` (`rule`, `message`, `text`), and the design's own change (`set_parameter` of the bound parameter) goes through. A constant that a later change of a bound value does not allow is moved in the evaluation, with a warning on the part.
- **A design with components.** A design with components inserted linked with `parameters` or `config` keeps its components, joints and motion links and is read in its options; `set_component_parameters` configures the kept source again and updates the tree in place ([A design linked with its components](../topics/a-design-linked-with-its-components.md), "Options"). A design without components is a derived part as above.

**The `configure` query of a component.** With `component` (an inserted component, a BUILD part or a design linked with its components and options) and optional `parameters` (values to try, by option, as `set_component_parameters` takes them) and `config` (a row to try instead of its own; an unknown row is refused with the rows), the `configure` query answers as for the design ([Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries): `options`, `row`, `rows_by_options`, `designation_values`, `moves`, `refused`, `problems`, `warnings`) for that component's source with its values, and `designation`, `parameters` (its values as written) and `error` (as `library_parts` gives them); its bound options are `driven` and have `bound` true and `parameter` (the expression). The tried constants may move; nothing changes. For the edit panel it also gives the rows a derived part may take: `rows` (the source's configuration rows' names, in the table's order; empty for a source without rows), `config` (the part's own row, null when it takes the source's default), `default_row` (that default, null without rows), `closed` (whether the source's table is closed, so that the panel offers an open table's options beside its rows, a part cut to length's L beside its stock rows, and a closed table's by its rows only) and `open` (a closed table's open options, which the panel offers beside the rows). With `rows_by_options` true Edit Options offers no row chooser beside the options. A BUILD part changes its row with `build_edit`'s `config`, another component with `set_component_parameters`' `config`.

## Also described in

- [Queries](../topics/queries.md)
- [Save targets with a shared source](../topics/save-targets-with-a-shared-source.md)
- [Options of inserted components](../topics/options-of-inserted-components.md)
- [Options of inserted components › Which components have options](../topics/options-of-inserted-components.md#which-components-have-options)
- [Feature definitions › sheet_punch](../topics/feature-definitions.md#sheet_punch)
- [Components and occurrences › Component commands and queries › Inserting with options, and through MCP](../topics/components-and-occurrences.md#inserting-with-options-and-through-mcp)
- [Joints › Joints in library designs › Joints of library designs with options](../topics/joints.md#joints-of-library-designs-with-options)
- [Joints › Joints in library designs › Joints between the parts of a library design](../topics/joints.md#joints-between-the-parts-of-a-library-design)
- [Linked faces followed on a reread](../topics/linked-faces-followed-on-a-reread.md)
- [Names and ids of a linked design's bodies](../topics/names-and-ids-of-a-linked-designs-bodies.md)
- [Linked sketches and construction](../topics/linked-sketches-and-construction.md)
- [Linked lines read again in an edit](../topics/linked-lines-read-again-in-an-edit.md)
- [A design linked with its components › Options of a linked tree](../topics/a-design-linked-with-its-components.md#options-of-a-linked-tree)
- [Component libraries › Library designs of several parts](../topics/component-libraries.md#library-designs-of-several-parts)
- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
- [Component libraries › Library rows' standards, suppliers](../topics/component-libraries.md#library-rows-standards-suppliers)
- [Mount frames › Origins of inserted components](../topics/mount-frames.md#origins-of-inserted-components)
- [Placing on a hole frame](../topics/placing-on-a-hole-frame.md)
- [Modeled Threads of a library component](../topics/modeled-threads-of-a-library-component.md)
- [Mount Component on a flat face › Failed features of a placed part's source](../topics/mount-component-on-a-flat-face.md#failed-features-of-a-placed-parts-source)
