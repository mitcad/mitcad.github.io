# `configurations`

Gives the design's configuration table with its options, rows and rules; given rules are checked against it without changing anything.

A query of [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries). Asked as `{"query": "configurations", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `rules` |  |  |  | no | (optional: rules to check in place of the table's; the answer is the table's with them, and nothing changes) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "configurations"
}
```

## Result

`configurations` (the table or null), `selector_values` ({option: the rows' values as texts in natural order: `M2.5`, `M3`, `M10`}), `current` (the row the parameters have, or null), `problems`, `rule_problems` (each rule problem with its place, [Rules](../topics/configurations-options-rows-and-rules.md#rules))

## Also described in

- [Configurations: options, rows and rules › The table](../topics/configurations-options-rows-and-rules.md#the-table)
- [Configurations: options, rows and rules › Rules](../topics/configurations-options-rows-and-rules.md#rules)
- [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries)
- [Component libraries › Configuration tables](../topics/component-libraries.md#configuration-tables)
- [Component libraries › Parts cut to length](../topics/component-libraries.md#parts-cut-to-length)
- [Import and export › .sldprt and .sldasm import](../topics/import-and-export.md#sldprt-and-sldasm-import)
