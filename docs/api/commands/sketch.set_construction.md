# `sketch.set_construction`

Makes curves construction curves or ordinary ones.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.set_construction", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` | array of string |  |  | yes | The curves (c<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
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
