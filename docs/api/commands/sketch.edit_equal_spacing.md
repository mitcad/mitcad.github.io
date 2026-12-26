# `sketch.edit_equal_spacing`

Changes an equal spacing.

A command of [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md). Run as `{"cmd": "sketch.edit_equal_spacing", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `constraint` | string |  |  | yes | The equal spacing (k<n>) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `anchors` | array of string |  |  | no | Its anchors |
| `direction` | string |  |  | no | along: the line (c<n>) |
| `keep_order` | boolean |  | `false` | no | Keep the anchors' order |
| `mode` | one of `horizontal`, `vertical`, `along`, `point_to_point` |  |  | no | What the intervals measure |

## Example

```json
{
  "cmd": "sketch.edit_equal_spacing",
  "constraint": "k7",
  "mode": "vertical",
  "sketch": "F1"
}
```

## Result

Notes: the members, their order, the mode or the direction; what is not given stays (a mode other than `along` drops the direction), a directional spacing is sorted again unless `keep_order`; its dimension stays and keeps driving; undo step `Edit Equal Spacing in Sketch1`; `made` [the constraint's id]. Refused as `sketch.add_equal_spacing` is, and for a constraint that is no equal spacing (`k3 is not an equal spacing`)

## Refusals and errors

- Refused as `sketch.add_equal_spacing` is, and for a constraint that is no equal spacing (`k3 is not an equal spacing`)

## In the reference

```json
{"cmd": "sketch.add_equal_spacing", "sketch": "F1", "anchors": ["p1", "p2", "p3"], "mode": "horizontal", "spacing": 10}
{"cmd": "sketch.edit_equal_spacing", "sketch": "F1", "constraint": "k7", "mode": "vertical"}
```

In the definition:

## Also described in

- [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md)
