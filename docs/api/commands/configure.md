# `configure`

Chooses option values, with the rules' cascade.

A command of [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries). Run as `{"cmd": "configure", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `values` | object | mm or rad |  | yes | Values by option: a number (mm or radians), an expression, or a text parameter's text |

## Example

```json
{
  "cmd": "configure",
  "values": {
    "Length": "800 mm"
  }
}
```

## Result

changed, moves, row (or null), refused (null, or the rule that refused the change: nothing changed).

`changed`, `moves`, `row` (the combination's row or null), `refused` (null, or `{"rule", "message", "text"}` when the cascade cannot repair the change: then nothing changed), `warnings` (the `warn` actions that hold); undo step `Configure Color = Black` (`Configure Color = Black, Length = 800 mm` for more). Refused without values

## Refusals and errors

- An expression with parameter references, a driven option and a parameter that is no option are refused.
- `null` is for the command only: the query refuses it.
- The `configure` query takes one of its three forms: `library` with `component` or `parameters` is refused, `component` with `values` too (its values to try are `parameters`), and `config` without `component` (the design's own rows are applied with `apply_configuration`).
- `changed`, `moves`, `row` (the combination's row or null), `refused` (null, or `{"rule", "message", "text"}` when the cascade cannot repair the change: then nothing changed), `warnings` (the `warn` actions that hold); undo step `Configure Color = Black` (`Configure Color = Black, Length = 800 mm` for more).
- Refused without values
- Result: changed, moves, row (or null), refused (null, or the rule that refused the change: nothing changed).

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
