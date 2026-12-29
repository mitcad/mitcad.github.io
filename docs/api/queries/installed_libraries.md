# `installed_libraries`

Lists the component libraries on this computer, each at its newest version, with their components and whether each is configurable (its options, published parameters and rows): what insert_component's library can name. Nothing is fetched.

A query of [Component libraries › Library parts](../topics/component-libraries.md#library-parts). Asked as `{"query": "installed_libraries", …}`.

## Fields

none

## Example

```json
{
  "query": "installed_libraries"
}
```

## Result

`libraries`: each library on this computer at its newest version, never fetched: `id`, `name`, `url`, `rev`, `label`, `license`, `access` ([Libraries for Pro and Enterprise subscribers](../topics/libraries-for-pro-and-enterprise-subscribers.md)), `components` (`id`, `name`, `category`, `configurable`, `options`, `published`, `rows`, `default_row`)

## Also described in

- [Components and occurrences › Component commands and queries › Inserting with options, and through MCP](../topics/components-and-occurrences.md#inserting-with-options-and-through-mcp)
- [Component libraries › Parts cut to length](../topics/component-libraries.md#parts-cut-to-length)
- [The index of a library](../topics/the-index-of-a-library.md)
- [Libraries for Pro and Enterprise subscribers](../topics/libraries-for-pro-and-enterprise-subscribers.md)
- [Libraries for a newer MitCad](../topics/libraries-for-a-newer-mitcad.md)
