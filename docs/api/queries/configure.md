# `configure`

Tells what choosing configuration options would give (each option's value and allowed values, the matching row, the problems and the rules' warnings), without changing anything: of the design, of an inserted component, or of a library's component before it is inserted.

A query of [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries). Asked as `{"query": "configure", …}`.

## Fields

the design's own options: `values` (optional: values to try, as `configure`'s, without `null`); an inserted component's: `component` with optional `parameters` and `config`; a library's component before it is inserted: `library` with `values` ([Options of inserted components](../topics/options-of-inserted-components.md))

## Example

```json
{
  "query": "configure",
  "values": {
    "Length": 800
  }
}
```

## Result

the design's: `options` (each option in order, after the cascade of `values`: `name`, `kind` (`number` or `text`), `unit`, `value` (mm or rad, or the text), `text`, `expression`, `driven`, `domain`, `allowed`, `restricted_by` (the rules that narrow it)), `row` (the combination's row, or null), `rows_by_options` (true when the options' values choose the row: a closed table whose rows each give its options, but for open ones, a combination of their own; the Configuration bar then shows the row instead of a chooser), `designation_values` ({option: text} as a designation pattern takes them), `moves`, `refused` (as `configure`'s), `problems`, `warnings`. Nothing changes

## Refusals and errors

- An expression with parameter references, a driven option and a parameter that is no option are refused.
- `null` is for the command only: the query refuses it.
- The `configure` query takes one of its three forms: `library` with `component` or `parameters` is refused, `component` with `values` too (its values to try are `parameters`), and `config` without `component` (the design's own rows are applied with `apply_configuration`).
- the design's: `options` (each option in order, after the cascade of `values`: `name`, `kind` (`number` or `text`), `unit`, `value` (mm or rad, or the text), `text`, `expression`, `driven`, `domain`, `allowed`, `restricted_by` (the rules that narrow it)), `row` (the combination's row, or null), `rows_by_options` (true when the options' values choose the row: a closed table whose rows each give its options, but for open ones, a combination of their own; the Configuration bar then shows the row instead of a chooser), `designation_values` ({option: text} as a designation pattern takes them), `moves`, `refused` (as `configure`'s), `problems`, `warnings`.

## In the reference

A **value** in `configure` and in the `configure` query is a text option's text (`"Black"`), or for a number option a number in mm or rad (as `set_parameter`'s `value`) or a constant expression (`"800 mm"`); `configure` writes the constant (`'Black'`, `800 mm`). An expression with parameter references, a driven option and a parameter that is no option are refused. `null` is for the command only: the query refuses it.

The `configure` query takes one of its three forms: `library` with `component` or `parameters` is refused, `component` with `values` too (its values to try are `parameters`), and `config` without `component` (the design's own rows are applied with `apply_configuration`).

## Also described in

- [Queries](../topics/queries.md)
- [Configurations: options, rows and rules › The table](../topics/configurations-options-rows-and-rules.md#the-table)
- [Configurations: options, rows and rules › Open options of a closed table](../topics/configurations-options-rows-and-rules.md#open-options-of-a-closed-table)
- [Configurations: options, rows and rules › Rules](../topics/configurations-options-rows-and-rules.md#rules)
- [Configurations: options, rows and rules › The cascade](../topics/configurations-options-rows-and-rules.md#the-cascade)
- [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries)
- [Configurations: options, rows and rules › Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)
- [Options of inserted components](../topics/options-of-inserted-components.md)
- [Options of inserted components › Which components have options](../topics/options-of-inserted-components.md#which-components-have-options)
- [Components and occurrences › Component commands and queries › Inserting with options, and through MCP](../topics/components-and-occurrences.md#inserting-with-options-and-through-mcp)
- [Joints › Joints in library designs › Joints of library designs with options](../topics/joints.md#joints-of-library-designs-with-options)
- [A whole design linked with its components › Options of a linked tree](../topics/a-whole-design-linked-with-its-components.md#options-of-a-linked-tree)
- [Component libraries › Configuration tables](../topics/component-libraries.md#configuration-tables)
- [Component libraries › Library parts](../topics/component-libraries.md#library-parts)
- [Component libraries › Parts cut to length](../topics/component-libraries.md#parts-cut-to-length)
- [Modeled Threads of a library component](../topics/modeled-threads-of-a-library-component.md)
