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

`changed`, `moves`, `row` (the combination's row or null), `refused` (null, or `{"rule", "message", "text"}` when the cascade cannot repair the change: then nothing changed); undo step `Configure Color = Black` (`Configure Color = Black, Length = 800 mm` for more)

## Refusals and errors

- An expression with parameter references, a driven option and a parameter that is no option are refused.
- `changed`, `moves`, `row` (the combination's row or null), `refused` (null, or `{"rule", "message", "text"}` when the cascade cannot repair the change: then nothing changed); undo step `Configure Color = Black` (`Configure Color = Black, Length = 800 mm` for more)
- Result: changed, moves, row (or null), refused (null, or the rule that refused the change: nothing changed).

## In the reference

A **value** in `configure` and in the `configure` query is a text option's text (`"Black"`), or for a number option a number in mm or rad (as `set_parameter`'s `value`) or a constant expression (`"800 mm"`); `configure` writes the constant (`'Black'`, `800 mm`). An expression with parameter references, a driven option and a parameter that is no option are refused.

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
