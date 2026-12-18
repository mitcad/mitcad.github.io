# `sketch3d.set_driven`

Makes a dimension driven or driving.

A command of [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md). Run as `{"cmd": "sketch3d.set_driven", …}`.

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

driven: it only measures, its parameter goes when nothing else uses it; driving: at its measured value

## In the reference

**Editing** in the application (app/COMMANDS.md "3D sketch editing") sends these commands as an API client would: a relation or a dimension added from the selection (`sketch3d.add_constraint`, `sketch3d.add_dimension` without `value`: at what it measures; several alignments merged into one step), `sketch3d.set_dimension` and `sketch3d.set_driven` from the list, `sketch3d.remove` of a relation, a dimension or the selection (`dependents` once the user takes them), `sketch3d.fix`, `sketch3d.detach`, `sketch3d.attach` and `sketch3d.replace_reference` with a source picked in the view, and `sketch3d.drag` with `preview` while a point, a curve (its points by one offset) or a tangent handle is dragged, without it on release.

## Also described in

- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
- [Make Driven and Make Driving on a sketch dimension](../topics/make-driven-and-make-driving-on-a-sketch-dimension.md)
