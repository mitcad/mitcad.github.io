# `parameter_groups`

Lists the groups of user parameters with their parameters, a parent before its subgroups.

A query of [Queries](../topics/queries.md). Asked as `{"query": "parameter_groups", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "parameter_groups"
}
```

## Result

`groups`: every group of user parameters, a parent before its subgroups, in the order they were made: `path`, `name` (its own), `parent` (`""` at the top), `parameters` (the names in it, not in its subgroups), its form fields ([Parameter groups](../topics/parameters.md#parameter-groups)); `order`: the top level's

## Also described in

- [Parameters › Parameter groups](../topics/parameters.md#parameter-groups)
- [The user parameters of a linked skeleton](../topics/the-user-parameters-of-a-linked-skeleton.md)
