# `parameters`

Lists the document's parameters (user parameters, the features' model parameters and the values of driven dimensions) with their expressions, values, units and comments.

A query of [Queries](../topics/queries.md). Asked as `{"query": "parameters", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "parameters"
}
```

## Result

`name`, `expression`, `unit` (`""` for unitless), `value` (mm or rad), `text` (the value in its unit, `"12.5 mm"`), `number_text` (the same without the unit, `"12.5"`; a text parameter's text), `shown_expression` (the expression as the parameters table shows it: the number alone when the expression is one literal in the parameter's own unit, `"10"` for `10 mm` in a millimeter parameter, else the expression as written), `comment`, `kind` (`user`, `model`, `reference`: a driven dimension's, read-only, `linked`: a linked skeleton's, read-only), `owner` (the feature of a model or reference parameter), `dependencies` (names its expression and its limits use), `favorite` and `published`, `type`, and when set `published_own`, `type_set`, the form fields, `overridden` ([Parameter forms](../topics/parameters.md#typed-parameters-and-parameter-forms)), `group` (a user parameter's group, only when it is in one; [Parameter groups](../topics/parameters.md#parameter-groups)); for a user parameter something uses `used_by` (what keeps `delete_parameter` from deleting it, in words: features, bindings, CAM setups and operations, `a sketch dimension of the drawing <name>` and `a dimensional constraint of the drawing <name>` (of a component's drawing with ` in <component>`), `the rule <name>`, `the configurations`, and the parameters whose expressions use it, a feature's as `d1 of the feature Extrude1`); with limits also `limits`, `unclamped`, `unclamped_text`, `unclamped_number_text` (without the unit), `limited`, `limit_message`, `limit_references`, and `intrinsic` for a feature's own limits ([Parameter limits](../topics/parameters.md#parameter-limits)); for a driven dimension of a linked projection of a linked design's circle or arc `source_parameter` and `source_component` (the parameter that drives that curve there and the linked component's name; [The linked parameter beside a driven dimension](../topics/the-linked-parameter-beside-a-driven-dimension.md)); for a `linked` one `source_parameter`, `source_component` and `source_gone`, and `group` under the component's name ([The user parameters of a linked skeleton](../topics/the-user-parameters-of-a-linked-skeleton.md))

## Also described in

- [Values](../topics/values.md)
- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Point coordinates as expressions](../topics/point-coordinates-as-expressions.md)
- [Files and version history › Comparison of versions](../topics/files-and-version-history.md#comparison-of-versions)
- [Parameters › Parameter limits](../topics/parameters.md#parameter-limits)
- [Parameters › Allowed values](../topics/parameters.md#allowed-values)
- [Parameters › Text parameters](../topics/parameters.md#text-parameters)
- [Parameters › Parameter groups](../topics/parameters.md#parameter-groups)
- [Parameter commands and queries › Move to User Parameters](../topics/parameter-commands-and-queries.md#move-to-user-parameters)
- [Parameter commands and queries › Parameters as CSV](../topics/parameter-commands-and-queries.md#parameters-as-csv)
- [Tables](../topics/tables.md)
- [Configurations: options, rows and rules › The table](../topics/configurations-options-rows-and-rules.md#the-table)
- [Configurations: options, rows and rules › Rules](../topics/configurations-options-rows-and-rules.md#rules)
- [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries)
- [Configurations: options, rows and rules › Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)
- [Configurations: options, rows and rules › Filling a closed table](../topics/configurations-options-rows-and-rules.md#filling-a-closed-table)
- [Options of inserted components](../topics/options-of-inserted-components.md)
- [Options of inserted components › Which components have options](../topics/options-of-inserted-components.md#which-components-have-options)
- [Parameters and properties in drawings' texts › Parameters in drawings' texts](../topics/parameters-and-properties-in-drawings-texts.md#parameters-in-drawings-texts)
- [Ratios in percent](../topics/ratios-in-percent.md)
