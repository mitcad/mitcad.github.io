# `sketch3d.set_driven`

Makes a dimension driven or driving.

A command of [3D sketch commands › Relations and dimensions of 3D sketches](../topics/3d-sketch-commands.md#relations-and-dimensions-of-3d-sketches). Run as `{"cmd": "sketch3d.set_driven", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | string |  |  | yes | The dimension (k<n>) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `driven` | boolean |  | `true` | no | Driven (true) or driving |

## Example

```json
{
  "cmd": "sketch3d.set_driven",
  "dimension": "k3",
  "sketch": "F1"
}
```

## Result

driven: it only measures, its parameter goes when nothing else uses it; driving: at its measured value; `Make Driven` or `Make Driving`

## Also described in

- [Sketch commands › Make Driven and Make Driving on a sketch dimension](../topics/sketch-commands.md#make-driven-and-make-driving-on-a-sketch-dimension)
- [3D sketch commands › Editing 3D sketches › Editing in the application](../topics/3d-sketch-commands.md#editing-in-the-application)
