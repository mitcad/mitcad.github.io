# `design_properties`

Gives the design's summary properties, such as its title, author and keywords, and its statistics, such as when it was created and last saved.

A query of [Design properties](../topics/design-properties.md). Asked as `{"query": "design_properties", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "design_properties"
}
```

## Result

`set` (`Summary`), `summary`: `title`, `subject`, `author`, `keywords`, `comments` (empty where not set), `statistics`: `created`, `last_saved`, `last_saved_by`, `last_saved_with` (null where not known)

## Also described in

- [Property values that refer to other values, and linked designs' properties](../topics/property-values-that-refer-to-other-values-and-linked-designs-properties.md)
