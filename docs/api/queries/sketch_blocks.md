# `sketch_blocks`

Lists the sketch blocks with their instances, the blocks they hold and an outline for a preview.

A query of [Sketch queries](../topics/sketch-queries.md). Asked as `{"query": "sketch_blocks", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "sketch_blocks"
}
```

## Result

`blocks`: `id`, `name`, `instances` (in sketches and blocks), `holds` (the blocks it holds), `entities`, `outline` (its curves as polylines in its frame, for a preview), `bounds` [x0, y0, x1, y1]; `open`: `sketch`, `instance`, `block` while a block is being edited; see [Sketch blocks](../topics/sketch-commands.md#sketch-blocks)

## Also described in

- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
