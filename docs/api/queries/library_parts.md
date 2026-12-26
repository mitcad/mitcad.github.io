# `library_parts`

Lists the components inserted from component libraries with their library records, versions and occurrences.

A query of [Component libraries › Library parts](../topics/component-libraries.md#library-parts). Asked as `{"query": "library_parts", …}`.

## Fields

none

## Example

```json
{
  "query": "library_parts"
}
```

## Result

`parts`: per library component of the design, `component`, `name`, `linked`, `occurrences`, `library` (as recorded), `version` (`v1.0.0 (3f9a2c1)`); a component with options adds `options`: `part`, `source`, `config`, `parameters` (its values as written: the part's own expression, or the name of the design's parameter), `row`, `designation`, `error` (the rule a bound value breaks, or why the source cannot be made; null) and `options` (as the `configure` query's). Each BUILD source is an entry too ([Sources](../topics/build-profile-assemblies.md#sources)): `source`, `component` (null), `name`, `library` (the record: `library`, `url`, `rev`, `component`, `label`, ...), `url`, `rev`, `label`, `designation` (the pattern), `build`, `supplier`, `part_number`, `supplier_url`, `config` (null), `version` and `uses` (the derived parts)

## Also described in

- [Options of inserted components](../topics/options-of-inserted-components.md)
- [A whole design linked with its components › Options of a linked tree](../topics/a-whole-design-linked-with-its-components.md#options-of-a-linked-tree)
- [Component libraries › The parts list](../topics/component-libraries.md#the-parts-list)
- [Modeled Threads of a library component](../topics/modeled-threads-of-a-library-component.md)
- [Print service check](../topics/print-service-check.md)
- [BUILD: profile assemblies › Sources](../topics/build-profile-assemblies.md#sources)
- [A sketch's region as a profile's section](../topics/a-sketchs-region-as-a-profiles-section.md)
