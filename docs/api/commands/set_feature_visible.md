# `set_feature_visible`

The light bulb of a sketch or a construction feature.

A command of [Commands › Visibility and display](../topics/commands.md#visibility-and-display). Run as `{"cmd": "set_feature_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The sketch or construction feature |
| `visible` | boolean |  |  | yes | Shown or hidden |

## Example

```json
{
  "cmd": "set_feature_visible",
  "uid": "F1",
  "visible": false
}
```

## Result

undo step `Show Sketch1` / `Hide Plane1` unless nothing changes; nothing recomputed

## In the reference

- Sketches and construction features: by default a sketch is hidden while a feature uses it (a profile, curves or points; suppressed features and those after the marker count too) and shown while none does; construction geometry is shown. A sketch or a 3D sketch that projects or intersects another sketch's curves or points (`sketch.project`, also with `section`, and a 3D sketch's linked projections) does not use that sketch: the source stays shown while more of its curves are picked. A light bulb set with `set_feature_visible` wins; it is kept and saved with the feature (`"visible": true` or `false`) only where it differs from the default, so showing a hidden sketch that no feature uses forgets it.

## Also described in

- [Commands › Visibility and display](../topics/commands.md#visibility-and-display)
- [Commands › Visibility and display › A sketch that stays shown when a feature uses it](../topics/commands.md#a-sketch-that-stays-shown-when-a-feature-uses-it)
- [A sketch shown again hides with its next consumer](../topics/a-sketch-shown-again-hides-with-its-next-consumer.md)
- [Joints drawn in the view by their eyes](../topics/joints-drawn-in-the-view-by-their-eyes.md)
- [View › Show of the whole design](../topics/view--show-of-the-whole-design.md)
- [Intersection Curve](../topics/intersection-curve.md)
- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
- [The eyes of a component's folders](../topics/the-eyes-of-a-components-folders.md)
- [Coordinate System](../topics/coordinate-system.md)
