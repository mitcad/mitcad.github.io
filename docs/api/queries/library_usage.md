# `library_usage`

Lists the library components the design uses, with their libraries and how many times each is placed.

A query of [Component libraries › The library parts a design uses](../topics/component-libraries.md#the-library-parts-a-design-uses). Asked as `{"query": "library_usage", …}`.

## Fields

none

## Example

```json
{
  "query": "library_usage"
}
```

## Result

`parts`: one per library component, `{"library", "url", "component", "count", "rows"}`
