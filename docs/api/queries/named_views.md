# `named_views`

Lists the document's named views with their cameras.

A query of [Queries](../topics/queries.md). Asked as `{"query": "named_views", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "named_views"
}
```

## Result

in the order added: `name`, `eye`, `target`, `up`, `perspective` (when true), `orthographic_faces` (when true), `height`, `display_state` (the [Display State](../topics/display-states.md) the view brings, when set)

## Also described in

- [Display States](../topics/display-states.md)
