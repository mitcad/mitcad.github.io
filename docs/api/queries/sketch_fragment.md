# `sketch_fragment`

Copies sketch geometry: the chosen curves, points and texts with what holds them, ready to paste into a sketch.

A query of [Sketch queries](../topics/sketch-queries.md). Asked as `{"query": "sketch_fragment", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` |  |  |  |  |  |
| `items` |  |  |  |  | (points, curves and texts: `p3`, `c4`, `t5`; constraints and dimensions listed are ignored, they come with their geometry) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "items": [
    "c2",
    "t5"
  ],
  "query": "sketch_fragment",
  "sketch": "F1"
}
```

```json
{
  "items": [
    "c3",
    "c5"
  ],
  "query": "sketch_fragment",
  "sketch": "F1"
}
```

## Result

a copy of the items for `sketch.paste`: `sketch`, `sketch_name`, `base`, `outline` and `points` (for a preview), `entities`, `texts`, `kept`, `left_out`, `held` ([x, y]: the directions the copy's ties to the origin and axes hold), `fragment` (`version`, `base`, `entities`, `texts`, `constraints`, `dimensions`, `references`, `left_out`); of a 3D sketch: `kind` `3d`, `references` (a count) and its fragment for `sketch3d.paste`; see [Copy and paste of sketch geometry](../topics/sketch-commands.md#copy-and-paste-of-sketch-geometry)

## Also described in

- [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files)
- [Sketch commands › Copy and paste of sketch geometry](../topics/sketch-commands.md#copy-and-paste-of-sketch-geometry)
- [Sketch commands › Paste a sketch as a new sketch](../topics/sketch-commands.md#paste-a-sketch-as-a-new-sketch)
- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
- [3D sketch commands › Editing 3D sketches](../topics/3d-sketch-commands.md#editing-3d-sketches)
- [3D sketch commands › Copy and paste of 3D sketch geometry](../topics/3d-sketch-commands.md#copy-and-paste-of-3d-sketch-geometry)
- [2D drafting › Sketch interop › `drafting_from_sketch`](../topics/2d-drafting.md#drafting_from_sketch)
- [2D drafting › Sketch interop › `drafting_to_sketch`](../topics/2d-drafting.md#drafting_to_sketch)
