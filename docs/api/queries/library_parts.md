# `library_parts`

Lists the components inserted from component libraries with their library records, versions and occurrences.

A query of [Component libraries › Library parts](../topics/component-libraries.md#library-parts). Asked as `{"query": "library_parts", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "library_parts"
}
```

## Result

`parts`: `component`, `name`, `linked`, `occurrences`, `library` (as recorded), `version` (`v1.0.0 (3f9a2c1)`)

a component with options has `options`: `part`, `source`, `config`, `parameters` (its values as written: the part's own expression, or the name of the design's parameter), `row`, `designation`, `error` (the rule a bound value breaks, or why the source cannot be made; null) and `options` (as the `configure` query's)

## Also described in

- [Options of inserted components](../topics/options-of-inserted-components.md)
- [BUILD: profile assemblies › Sources](../topics/build-profile-assemblies.md#sources)
- [A whole design linked with its components](../topics/a-whole-design-linked-with-its-components.md)
- [Print service check](../topics/print-service-check.md)
