# `design_properties`

Gives the design's component name, its summary properties, such as its title, author and keywords, and its statistics, such as when it was created and last saved and how long it has been open and worked on.

A query of [Properties › Design properties](../topics/properties.md#design-properties). Asked as `{"query": "design_properties", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "design_properties"
}
```

## Result

`set` (`Summary`), `summary`: `title`, `subject`, `author`, `keywords`, `comments` (empty where not set), `component_name`: `name` (the root component's; empty while it has the default name), `formula` (the one it follows, null for a name typed), `file_name` (the design's file without its extension, null while it has none), `statistics`: `created`, `last_saved`, `last_saved_by`, `last_saved_with` (null where not known), `open_seconds`, `active_seconds` (the totals up to the last save; 0 where the file has none); `session_counted`: `open_seconds`, `active_seconds` (what of the session open now those totals hold)

## Also described in

- [Properties › Linked designs' properties](../topics/properties.md#linked-designs-properties)
