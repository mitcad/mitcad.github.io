# `bearing_values`

Gives a printable bearing's derived values (bore, outside diameter, width and its rolling elements) from a bearing feature or a definition.

A query of [Printable bearings](../topics/printable-bearings.md). Asked as `{"query": "bearing_values", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  | no | (a bearing feature) or `def` (a definition as `add_feature` takes it, without `type`; a [printed fit](../topics/printed-fit-parameters.md) name the design does not have yet is read as its default) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "bearing_values",
  "uid": "F6"
}
```

## Result

`element`, `designation`, `bore`, `outside_diameter`, `width`, `flange`, `element_diameter`, `element_count`, `max_elements`, `pitch_diameter`, `radial_clearance`, `axial_clearance`, `element_gap`, `chamfer`, `min_wall`, `flank_angle`, `min_gap` (the least normal gap between an element and a race), `inner_wall`, `outer_wall` (null for a body's own race), `element_wall` (an element's thinnest), `hold` (how far an element reaches past its ridge, lips or lands), `max_overhang`, `raceway_depth`; a dumbbell's `waist_diameter`; airsoft `cage` (`ring`, `width`, `pocket_diameter`) and `purchased` (`designation`, `quantity`); with `groove` `groove` (`diameter`, `race`: `outer` or `inner`); with `seat` `seat` (as the `seat_frame` query gives it), `shaft_diameter` (the shaft's or the hole's) and `fits` (the designations within `fit_clearance`, the nearest first); `component_name` with `new_component`; `error` when the values make no printable bearing (then only `element` beside it). It changes nothing in the document

## Also described in

- [Placement by picked geometry › The `at` placement](../topics/placement-by-picked-geometry.md#the-at-placement)
- [Printed fit parameters](../topics/printed-fit-parameters.md)
