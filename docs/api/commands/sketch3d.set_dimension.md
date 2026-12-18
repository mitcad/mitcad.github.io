# `sketch3d.set_dimension`

Changes a dimension's value; a driven one becomes driving.

A command of [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md). Run as `{"cmd": "sketch3d.set_dimension", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | string |  |  | yes | The dimension (k<n>) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `value` | number or string | mm or rad |  | yes | Its value: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "sketch3d.set_dimension",
  "dimension": "k3",
  "sketch": "F1",
  "value": "w"
}
```

## Result

a number or expression changes its own parameter, a parameter's name binds it to that parameter, `name = expression` renames its parameter and sets it; a value that uses the dimension's own parameter keeps that parameter as a user parameter, and its bare name only moves it there (result `user_parameters` and `notes`, as `sketch.set_dimension`'s; see Values); a driven one becomes driving; undo step `Edit Dimension in 3DSketch1`

## In the reference

**Editing** in the application (app/COMMANDS.md "3D sketch editing") sends these commands as an API client would: a relation or a dimension added from the selection (`sketch3d.add_constraint`, `sketch3d.add_dimension` without `value`: at what it measures; several alignments merged into one step), `sketch3d.set_dimension` and `sketch3d.set_driven` from the list, `sketch3d.remove` of a relation, a dimension or the selection (`dependents` once the user takes them), `sketch3d.fix`, `sketch3d.detach`, `sketch3d.attach` and `sketch3d.replace_reference` with a source picked in the view, and `sketch3d.drag` with `preview` while a point, a curve (its points by one offset) or a tangent handle is dragged, without it on release.

## Also described in

- [Values](../topics/values.md)
- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
- [3D sketches: `spatial_sketch` and `sketch3d` › Fillet of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#fillet-of-3d-sketches)
