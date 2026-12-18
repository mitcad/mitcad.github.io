# `sketch_blocks`

Lists the sketch blocks with their instances, the blocks they hold and an outline for a preview.

A query of [Sketch blocks](../topics/sketch-blocks.md). Asked as `{"query": "sketch_blocks", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "sketch_blocks"
}
```

## Result

Notes: `blocks`: `id`, `name`, `instances` (in sketches and blocks), `holds` (the blocks it holds), `entities`, `outline` (its curves as polylines in its frame, for a preview), `bounds` [x0, y0, x1, y1]; `open`: `sketch`, `instance`, `block` while a block is being edited

## Refusals and errors

- Its `instances` are instances of other blocks inside it (nested blocks), in the content's ids; a block holding itself, directly or through others, is refused.
- Projected and intersected geometry and texts cannot go into a block (refused in words); the sketch's origin and axes are not taken.

## In the reference

- **The block** (the design file's `sketch_blocks`): its `name` (unique), and its `content`, a copied fragment (*Copy and paste of sketch geometry*) in the block's own frame: the base point at the origin, the base direction along +x; its points and curves, the constraints and dimensions between them (a dimension keeps its value and, where it uses other parameters, its expression). Its `instances` are instances of other blocks inside it (nested blocks), in the content's ids; a block holding itself, directly or through others, is refused. Projected and intersected geometry and texts cannot go into a block (refused in words); the sketch's origin and axes are not taken.

## Also described in

- [Sketch blocks](../topics/sketch-blocks.md)
