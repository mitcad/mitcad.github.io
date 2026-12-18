# `flex_items`

Lists the Flex items before the timeline marker with their bodies, lengths and the parameters that hold the lengths.

A query of [Flex items › Flex commands and queries](../topics/flex-items.md#flex-commands-and-queries). Asked as `{"query": "flex_items", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "flex_items"
}
```

## Result

every Flex item before the timeline marker, in timeline order: `{"uid", "name", "item" (its name), "type" (its origin's id, when it has one), "body", "length", "length_parameter" (the name of the parameter that holds it), "mass" (grams, when the item has a mass per length: the length in metres times the grams per metre), "warnings" (how many)}`; the rows of a cut list. The `parts_list` query's row of an item's body has the item's name as its `designation`, and `flex` (the item's uid), `length` and `flex_type` (its origin's id) beside it; the body's computed properties have its `Length`

## Also described in

- [Flex items](../topics/flex-items.md)
