# `sketch.set_construction`

Makes curves construction curves or ordinary ones.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.set_construction", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` | array of string |  |  | yes | The curves (c<n>) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `construction` | boolean |  | `true` | no | Construction |

## Example

```json
{
  "cmd": "sketch.set_construction",
  "curves": [
    "c3"
  ],
  "sketch": "F1"
}
```

## Result

Notes: makes the curves construction curves (not in profiles) or ordinary ones

## Also described in

- [Sketch commands › Sketch offsets › Offset's Maintain Source Construction Mode](../topics/sketch-commands.md#offsets-maintain-source-construction-mode)
- [Sketch commands › Sketch offsets › Offset's Constrain to Source and Geometry Type](../topics/sketch-commands.md#offsets-constrain-to-source-and-geometry-type)
