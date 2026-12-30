# `installed_libraries`

Lists the component libraries on this computer, each at its newest version, with its component counts by category; with a search, a library or a category the components in pages, with options and rows on request: what insert_component's library and a Build command's part name. Nothing is fetched.

A query of [Component libraries › Library parts](../topics/component-libraries.md#library-parts). Asked as `{"query": "installed_libraries", …}`.

## Fields

none, or any of `search` (words: each is in the component's name, id or category or its library's name or id, in any case), `library` (id or name), `category`, `offset`, `limit` (default 50), `detail`

## Example

```json
{
  "limit": 20,
  "query": "installed_libraries",
  "search": "profile 30x30"
}
```

## Result

`libraries`: each library on this computer at its newest version, never fetched: `id`, `name`, `url`, `rev`, `label`, `license`, `access` ([Libraries for subscribers](../topics/libraries-for-subscribers.md)). Without fields each has `component_count` and `categories` (`{category: number of components}`), no components. With any field, the libraries that have some of the components asked for, each with those `components` (`id`, `name`, `category`, `configurable`; with `detail` true also `options`, `published`, `rows`, `default_row`, `threads`). `total`: all the components that match; `offset`; `hint`: how to ask for more, in words

## Also described in

- [Components and occurrences › Component commands and queries › Inserting with options, and through MCP](../topics/components-and-occurrences.md#inserting-with-options-and-through-mcp)
- [Component libraries › Parts cut to length](../topics/component-libraries.md#parts-cut-to-length)
- [The index of a library](../topics/the-index-of-a-library.md)
- [Libraries for subscribers](../topics/libraries-for-subscribers.md)
- [Libraries for a newer MitCad](../topics/libraries-for-a-newer-mitcad.md)
