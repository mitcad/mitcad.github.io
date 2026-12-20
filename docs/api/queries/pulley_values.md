# `pulley_values`

Gives a pulley's derived values (pitch diameter, toothed width and more) from a pulley feature or a definition, and the belt lengths that fit.

A query of [Pulleys › pulley](../topics/pulleys.md#pulley). Asked as `{"query": "pulley_values", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  | no | (a pulley feature) or `def` (a definition as `add_feature` takes it, without `type`; [printed fit parameters](../topics/printed-fit-parameters.md) named in it are evaluated at their defaults) |
| `belt_lengths` | value | mm |  | no | (optional: catalogue belt lengths in mm) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "belt_lengths": [
    200,
    280
  ],
  "query": "pulley_values",
  "uid": "F4"
}
```

## Result

`kind`, `tooth_width` (the toothed width), `length` (along the axis); `bore_diameter` (given, or a seated or placed pulley's from its shaft at the timeline marker, with `shaft_diameter` and the `seat` as `seat_frame` gives it); `flange_diameter` and `hub_diameter` (given or worked out, with flanges and a hub) and `computed` (those worked out, so that a panel shows them as computed until one is typed); with a profile `profile`, `pitch`, `pitch_line_offset`, `min_teeth`; the toothed kinds' `teeth`, `pitch_diameter`, `outside_diameter`, `root_diameter`; an idler's `diameter` (and `outside_diameter`); `section_area` (the toothed or running section's, without bore and flanges); with `belt_with` `center_distance`, `mate` (the other pulley's uid), `belt_length` (the belt's pitch length), `wrap_angles` (on the smaller and the larger pulley), `belt_teeth` (belt_length / pitch, with a profile), `teeth_in_mesh` (whole teeth on the smaller toothed pulley), `catalogue_length` (the nearest of `belt_lengths`, only when given); with a kept `belt_check` (by `uid`, as built) `belt_check`: `belt_check`'s answer for the two pulleys with `pulley`, or `{"pulley", "error"}` when the check cannot be made (not built, other components, not parallel, no shared belt), its catalogue `belt_lengths` of the query, else the library's or whole teeth as `belt_drive`'s; `error` when the values make no pulley or no belt

## Also described in

- [Seats on shafts](../topics/seats-on-shafts.md)
- [Placement by picked geometry › The `at` placement](../topics/placement-by-picked-geometry.md#the-at-placement)
- [Placement by picked geometry › Belt Drive](../topics/placement-by-picked-geometry.md#belt-drive)
- [Printed fit parameters](../topics/printed-fit-parameters.md)
