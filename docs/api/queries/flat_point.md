# `flat_point`

Maps a position on a sheet-metal body's flat pattern to the body, or a point of the body to the flat pattern, with the material depth from the front surface.

A query of [Queries › flat_point](../topics/queries.md#flat_point). Asked as `{"query": "flat_point", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "body": "F3.b0",
  "flat": [
    2.8,
    10
  ],
  "query": "flat_point"
}
```

```json
{
  "body": "F3.b0",
  "model": [
    3.5,
    10,
    -0.5
  ],
  "query": "flat_point"
}
```

## Refusals and errors

- A point outside the material fails.
- On a sheet laid flat by triangulation ([sheet_convert](../topics/feature-definitions.md#sheet_convert) with `development` `triangulated`) a pattern point has no place on the body: `flat` is refused (`the pattern is laid flat approximately, by triangulation: its points have no exact place on the body`).

## In the reference

Maps between a Flat Pattern's drawing and its body. An MCP read-only query.

```json
{"query": "flat_point","body":"F3.b0","flat":[2.8,10]}
{"query": "flat_point","body":"F3.b0","model":[3.5,10,-0.5]}
```

With `flat`, a drawing position, it answers the point of the body (`model`, on the front surface); with `model`, a point of the body inside its material, the drawing position (`flat`). Both answers have the `domain`, its `chart` coordinates and the material `depth` from the front surface. A point outside the material fails. On a sheet laid flat by triangulation ([sheet_convert](../topics/feature-definitions.md#sheet_convert) with `development` `triangulated`) a pattern point has no place on the body: `flat` is refused (`the pattern is laid flat approximately, by triangulation: its points have no exact place on the body`). The DXF export and what the command UI asks follow the same mapping.

## Also described in

- [Feature definitions › sheet_convert › Convert to Sheet Metal: approximate development by triangulation](../topics/feature-definitions.md#convert-to-sheet-metal-approximate-development-by-triangulation)
