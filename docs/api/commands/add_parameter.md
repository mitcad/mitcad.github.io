# `add_parameter`

Adds a named user parameter.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "add_parameter", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string | mm |  | yes | Its name: not a unit, function or constant (round, mm, pi) |
| `comment` | string |  |  | no | A comment |
| `expression` | string |  |  | no | Instead of value: an expression |
| `favorite` | boolean |  |  | no | Another name of published |
| `formula` | string or null |  |  | no | The default expression of a driven default; without value or expression it is the expression too |
| `group` | string |  |  | no | Its group: a path nested with / (Cabinet/Doors), made when it does not exist; empty for none |
| `help` | string or null |  |  | no | A sentence or two the form shows as the field's help |
| `label` | string or null |  |  | no | The name the form shows; empty: the name with _ as spaces |
| `max` | number or string or null |  |  | no | The greatest value (a value or an expression; null or "" removes it; model_reference {"section": "Parameter limits"}) |
| `min` | number or string or null |  |  | no | The least value (a value or an expression; null or "" removes it; model_reference {"section": "Parameter limits"}) |
| `per_occurrence` | boolean |  |  | no | Kept per occurrence of an inserted component of this design (a label's text): set with set_occurrence_parameters |
| `published` | boolean or null |  |  | no | On the design's form (true or false); null or left out: as its group |
| `step` | number or string or null |  |  | no | The step between allowed values (a value or an expression; null or "" removes it; model_reference {"section": "Parameter limits"}) |
| `strict` | boolean |  |  | no | Refuse values outside the limits instead of warning |
| `type` | one of `number`, `integer`, `boolean`, `choice`, `text`, ``, `null` |  |  | no | Its type: number, integer (a unitless whole number), boolean (1 or 0), choice (one of its values) or text; null or "": the type its unit and values give. A type that does not fit the unit or values is refused |
| `unit` | string | mm |  | no | Its unit (mm, in, deg, ...); left out: from the value |
| `value` | number or string | mm or rad |  | no | Its value: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `value_labels` | object or null |  |  | no | A label per allowed value, keyed by the value's expression as written in values ({"'flat'": "Flat base"}) |
| `value_pictures` | object or null |  |  | no | A picture per allowed value: an image file beside the design (a relative path) or an icon name of the app, keyed by the value's expression as written in values ({"'flat'": "Flat base"}) |
| `values` | array or null |  |  | no | The allowed values (expression texts or numbers); null or [] removes them |
| `visible_when` | string or null | mm |  | no | A condition (Holes, Width > 100 mm): the field is shown only while it holds |
| `widget` | one of `field`, `slider`, `checkbox`, `dropdown`, `pictures`, ``, `null` |  |  | no | The form's control: field, slider (needs min and max), checkbox (a boolean), dropdown or pictures (a choice); null or "": its type's default |

## Example

```json
{
  "cmd": "add_parameter",
  "comment": "Width",
  "name": "w",
  "value": "40 mm"
}
```

```json
{
  "cmd": "add_parameter",
  "expression": "w / 2",
  "name": "half"
}
```

```json
{
  "cmd": "add_parameter",
  "expression": "1",
  "label": "Mounting holes",
  "name": "Holes",
  "published": true,
  "type": "boolean"
}
```

## Refusals and errors

- A unit of another kind (a length to an angle or to no unit) keeps the number instead: an expression that is one number in the old unit (`0.2 mm`, as the `parameters` query's `shown_expression` gives `0.2`) becomes that number bare, read in the new unit (`0.2` without a unit, 0.2 deg), in the same undo step, and only when no other parameter's value changes with it (else refused: "gap cannot change to Number: rim would change from 0.12 cm to 0.3 cm"); any other expression stays and is refused when it does not fit the new unit.

## In the reference

- `add_parameter` and `set_parameter` reject commands containing both `value` and `expression`. `set_parameter` also accepts only `unit`, `comment`, `favorite` or `group`; a unit-only edit keeps the existing expression, so `10 mm` in `cm` stays 10 mm. A unit of another kind (a length to an angle or to no unit) keeps the number instead: an expression that is one number in the old unit (`0.2 mm`, as the `parameters` query's `shown_expression` gives `0.2`) becomes that number bare, read in the new unit (`0.2` without a unit, 0.2 deg), in the same undo step, and only when no other parameter's value changes with it (else refused: "gap cannot change to Number: rim would change from 0.12 cm to 0.3 cm"); any other expression stays and is refused when it does not fit the new unit.

## Also described in

- [Values](../topics/values.md)
- [Values › Formulas in the style of spreadsheets](../topics/values.md#formulas-in-the-style-of-spreadsheets)
- [Values › Refused expressions in words](../topics/values.md#refused-expressions-in-words)
- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [References between the entries of a command array](../topics/references-between-the-entries-of-a-command-array.md)
- [Parameters › Parameter limits](../topics/parameters.md#parameter-limits)
- [Parameters › Allowed values](../topics/parameters.md#allowed-values)
- [Parameters › Text parameters](../topics/parameters.md#text-parameters)
- [Parameters › Parameter groups](../topics/parameters.md#parameter-groups)
- [Parameter commands and queries › Parameters as CSV](../topics/parameter-commands-and-queries.md#parameters-as-csv)
- [Configurations: options, rows and rules › Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)
