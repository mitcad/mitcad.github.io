# `configure`

Tells what choosing configuration options would give (each option's value and allowed values, the matching row, the problems and the rules' warnings), without changing anything: of the design, of an inserted component, or of a library's component before it is inserted.

A query of [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries). Asked as `{"query": "configure", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `values` |  |  |  | no | (optional: values to try, as `configure`'s; nothing changes) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`options` (each option in order, after the cascade of `values`: `name`, `kind` (`number` or `text`), `unit`, `value` (mm or rad, or the text), `text`, `expression`, `driven`, `domain`, `allowed`, `restricted_by` (the rules that narrow it now)), `row` (the combination's row, or null), `rows_by_options` (true when the options' values choose the row, a closed table whose rows each give its options, but for open ones, a combination of their own; the Configuration bar then shows the row instead of a chooser), `designation_values` ({option: text} as a designation pattern takes them), `moves`, `refused` (as `configure`'s), `problems`

the `configure` answer (`options`, `row`, `designation_values`, `moves`, `refused`, `problems`) for that component's source with its values, `designation`, `parameters` (its values as written) and `error` (as `library_parts` gives them); its bound options are `driven` and have `bound` true and `parameter` (the expression). The tried constants may move; nothing changes

`library_configure`'s answer, read from the library on this computer; nothing changes

also `warnings`, as the design's own

## Refusals and errors

- An expression with parameter references, a driven option and a parameter that is no option are refused.
- `options` (each option in order, after the cascade of `values`: `name`, `kind` (`number` or `text`), `unit`, `value` (mm or rad, or the text), `text`, `expression`, `driven`, `domain`, `allowed`, `restricted_by` (the rules that narrow it now)), `row` (the combination's row, or null), `rows_by_options` (true when the options' values choose the row, a closed table whose rows each give its options, but for open ones, a combination of their own; the Configuration bar then shows the row instead of a chooser), `designation_values` ({option: text} as a designation pattern takes them), `moves`, `refused` (as `configure`'s), `problems`
- `component` (an inserted component, a BUILD part or a design linked with its components and options) and optional `parameters` (values to try, by option, as `set_component_parameters` takes them) and `config` (a row to try instead of its own, an unknown row is refused with the rows)
- the `configure` answer (`options`, `row`, `designation_values`, `moves`, `refused`, `problems`) for that component's source with its values, `designation`, `parameters` (its values as written) and `error` (as `library_parts` gives them); its bound options are `driven` and have `bound` true and `parameter` (the expression).

## In the reference

A **value** in `configure` and in the `configure` query is a text option's text (`"Black"`), or for a number option a number in mm or rad (as `set_parameter`'s `value`) or a constant expression (`"800 mm"`); `configure` writes the constant (`'Black'`, `800 mm`). An expression with parameter references, a driven option and a parameter that is no option are refused.

**A part's rows.** The `configure` query with `component` also gives the rows a derived part may take, for its edit panel: `rows` (the source's configuration rows' names, in the table's order; empty for a source without rows), `config` (the part's own row, null when it takes the source's default) and `default_row` (that default, null without rows). A BUILD part changes its row with `build_edit`'s `config`, another component with `set_component_parameters`' `config`. It also gives `closed`: whether the source's table is closed, so that the edit panel offers an open table's options beside its rows (a part cut to length's L beside its stock rows) and a closed table's by its rows only, but for its `open` options, which the answer lists and the panel offers beside the rows. `rows_by_options` tells that the options' values choose the row, as the design's `configure` answer does: Edit Options then offers no row chooser beside the options.

Library commands (Library commands):

## Also described in

- [Which components have options](../topics/which-components-have-options.md)
- [A part cut to length offers its length at every library version](../topics/a-part-cut-to-length-offers-its-length-at-every-library-version.md)
- [A design with components cut to length offers its length too](../topics/a-design-with-components-cut-to-length-offers-its-length-too.md)
- [Component libraries › Configuration tables](../topics/component-libraries.md#configuration-tables)
- [Configurations: options, rows and rules › The table](../topics/configurations-options-rows-and-rules.md#the-table)
- [Configurations: options, rows and rules › Open options of a closed table](../topics/configurations-options-rows-and-rules.md#open-options-of-a-closed-table)
- [Configurations: options, rows and rules › Rules](../topics/configurations-options-rows-and-rules.md#rules)
- [Configurations: options, rows and rules › The cascade](../topics/configurations-options-rows-and-rules.md#the-cascade)
- [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries)
- [Options of inserted components](../topics/options-of-inserted-components.md)
- [Configurations and tables](../topics/configurations-and-tables.md)
- [A whole design linked with its components](../topics/a-whole-design-linked-with-its-components.md)
- [Joints of library parts with options and between parts](../topics/joints-of-library-parts-with-options-and-between-parts.md)
