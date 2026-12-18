# `set_parameter`

Changes a parameter, all its fields in one undo step.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "set_parameter", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The parameter |
| `comment` | string |  |  | no | Its comment |
| `expression` | string |  |  | no | Instead of value: an expression |
| `favorite` | boolean |  |  | no | Another name of published |
| `formula` | string or null |  |  | no | The default expression of a driven default; without value or expression it becomes the expression; null or "" removes it |
| `group` | string |  |  | no | A user parameter's group: a path nested with / (Cabinet/Doors), made when it does not exist; "" takes it out of its group |
| `help` | string or null |  |  | no | A sentence or two the form shows as the field's help; null or "" clears it |
| `label` | string or null |  |  | no | The name the form shows; null or "": the name with _ as spaces |
| `max` | number or string or null |  |  | no | The greatest value (a value or an expression; null or "" removes it; model_reference {"section": "Parameter limits"}) |
| `min` | number or string or null |  |  | no | The least value (a value or an expression; null or "" removes it; model_reference {"section": "Parameter limits"}) |
| `per_occurrence` | boolean |  |  | no | A user parameter kept per occurrence of an inserted component of this design (a label's text): each occurrence may have its own value, set with set_occurrence_parameters |
| `published` | boolean or null |  |  | no | A user parameter on the design's form (true or false), or null to follow its group |
| `reset` | boolean |  | `false` | no | Puts the formula back as the expression |
| `step` | number or string or null |  |  | no | The step between allowed values (a value or an expression; null or "" removes it; model_reference {"section": "Parameter limits"}) |
| `strict` | boolean |  |  | no | Refuse values outside the limits instead of warning |
| `type` | one of `number`, `integer`, `boolean`, `choice`, `text`, ``, `null` |  |  | no | Its type: number, integer (a unitless whole number), boolean (1 or 0), choice (one of its values) or text; null or "": the type its unit and values give. A type that does not fit the unit or values is refused |
| `unit` | string |  |  | no | Its unit |
| `value` | number or string or boolean | mm or rad |  | no | Its new value, written in the parameter's unit: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2"); a boolean's true or false is written 1 or 0 |
| `value_labels` | object or null |  |  | no | A label per allowed value; null clears them, keyed by the value's expression as written in values ({"'flat'": "Flat base"}) |
| `value_pictures` | object or null |  |  | no | A picture per allowed value (an image file beside the design, or an icon name of the app); null clears them, keyed by the value's expression as written in values ({"'flat'": "Flat base"}) |
| `values` | array or null |  |  | no | The allowed values; null or [] removes them |
| `visible_when` | string or null | mm |  | no | A condition (Holes, Width > 100 mm): the field is shown only while it holds; null or "" removes it |
| `widget` | one of `field`, `slider`, `checkbox`, `dropdown`, `pictures`, ``, `null` |  |  | no | The form's control: field, slider (needs min and max), checkbox (a boolean), dropdown or pictures (a choice); null or "": its type's default |

## Example

```json
{
  "cmd": "set_parameter",
  "name": "w",
  "value": 50
}
```

```json
{
  "cmd": "set_parameter",
  "expression": "2 * h",
  "name": "w"
}
```

```json
{
  "cmd": "set_parameter",
  "group": "Cabinet",
  "name": "w"
}
```

## Result

changed (the parameters whose values changed).

`changed`: parameters whose values changed, the text parameters whose texts changed among them, whether `value` or `expression` was given

## Refusals and errors

- A unit of another kind (a length to an angle or to no unit) keeps the number instead: an expression that is one number in the old unit (`0.2 mm`, as the `parameters` query's `shown_expression` gives `0.2`) becomes that number bare, read in the new unit (`0.2` without a unit, 0.2 deg), in the same undo step, and only when no other parameter's value changes with it (else refused: "gap cannot change to Number: rim would change from 0.12 cm to 0.3 cm"); any other expression stays and is refused when it does not fit the new unit.

## In the reference

- `add_parameter` and `set_parameter` reject commands containing both `value` and `expression`. `set_parameter` also accepts only `unit`, `comment`, `favorite` or `group`; a unit-only edit keeps the existing expression, so `10 mm` in `cm` stays 10 mm. A unit of another kind (a length to an angle or to no unit) keeps the number instead: an expression that is one number in the old unit (`0.2 mm`, as the `parameters` query's `shown_expression` gives `0.2`) becomes that number bare, read in the new unit (`0.2` without a unit, 0.2 deg), in the same undo step, and only when no other parameter's value changes with it (else refused: "gap cannot change to Number: rim would change from 0.12 cm to 0.3 cm"); any other expression stays and is refused when it does not fit the new unit.

## Also described in

- [Values](../topics/values.md)
- [Values › Refused expressions in words](../topics/values.md#refused-expressions-in-words)
- [Commands](../topics/commands.md)
- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Parameters › Parameter limits](../topics/parameters.md#parameter-limits)
- [Parameters › Allowed values](../topics/parameters.md#allowed-values)
- [Parameters › Text parameters](../topics/parameters.md#text-parameters)
- [Parameters › Parameter groups](../topics/parameters.md#parameter-groups)
- [Parameters › Formula assistance](../topics/parameters.md#formula-assistance)
- [Parameter commands and queries › A parameter's range tried on a copy](../topics/parameter-commands-and-queries.md#a-parameters-range-tried-on-a-copy)
- [Configurations: options, rows and rules › The table](../topics/configurations-options-rows-and-rules.md#the-table)
- [Configurations: options, rows and rules › The cascade](../topics/configurations-options-rows-and-rules.md#the-cascade)
- [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries)
- [Configurations: options, rows and rules › Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)
- [Options of inserted components](../topics/options-of-inserted-components.md)
- [Parameters and properties in drawings' texts › Parameters in drawings' texts](../topics/parameters-and-properties-in-drawings-texts.md#parameters-in-drawings-texts)
- [Profiles › A whole sketch text as one profile](../topics/profiles.md#a-whole-sketch-text-as-one-profile)
- [Feature definitions › envelope › Envelope's box shape](../topics/feature-definitions.md#envelopes-box-shape)
- [Lines of linked designs read again in an edit](../topics/lines-of-linked-designs-read-again-in-an-edit.md)
- [BUILD: profile assemblies › A part's automatic name](../topics/build-profile-assemblies.md#a-parts-automatic-name)
