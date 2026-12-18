# `set_feature_visible`

The light bulb of a sketch or a construction feature.

A command of [Visibility and display](../topics/visibility-and-display.md). Run as `{"cmd": "set_feature_visible", …}`.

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

undo step `Show Sketch1` / `Hide Plane1` / `Hide 3DSketch1`. Any other feature is refused (`Extrude1 has no visibility of its own; show or hide its bodies`)

## Refusals and errors

- Any other feature is refused (`Extrude1 has no visibility of its own; show or hide its bodies`)

## In the reference

- **Sketches and construction features.** By default a sketch is hidden while a feature uses it and shown while none does ([Sketches hidden while features use them](../topics/visibility-and-display.md#sketches-hidden-while-features-use-them)); construction geometry, curve features, coordinate systems and joint origins are shown. A light bulb set with `set_feature_visible` wins; it is kept and saved with the feature (`"visible": true` or `false`) only where it differs from the default, so showing a hidden sketch that no feature uses forgets it. The `timeline` query gives a sketch's or construction feature's `visible` and `visible_set` (its light bulb was set). Deleting a feature forgets its visibility; `paste_new` and copied designs start with the defaults.

## Also described in

- [Feature definitions › spatial_sketch › A 3D sketch in the timeline and the browser](../topics/feature-definitions.md#a-3d-sketch-in-the-timeline-and-the-browser)
- [Curve features](../topics/curve-features.md)
- [Feature definitions › coordinate_system](../topics/feature-definitions.md#coordinate_system)
- [Joints › Joint features › Joint origin feature: joint_origin](../topics/joints.md#joint-origin-feature-joint_origin)
- [Joints › Joints drawn in the view](../topics/joints.md#joints-drawn-in-the-view)
- [Visibility and display](../topics/visibility-and-display.md)
- [Visibility and display › Sketches hidden while features use them](../topics/visibility-and-display.md#sketches-hidden-while-features-use-them)
- [Visibility and display › View › Show of the whole design](../topics/visibility-and-display.md#view--show-of-the-whole-design)
- [Visibility and display › The eyes of a component's folders](../topics/visibility-and-display.md#the-eyes-of-a-components-folders)
