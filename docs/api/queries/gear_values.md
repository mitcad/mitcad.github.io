# `gear_values`

Gives a gear's derived values (module, pitch, diameters and more) from a gear feature or a definition.

A query of [Gears › gear](../topics/gears.md#gear). Asked as `{"query": "gear_values", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  | no | (a gear feature) or `def` (a definition as `add_feature` takes it, without `type`; [printed fit parameters](../topics/printed-fit-parameters.md) named in it are evaluated at their defaults) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "gear_values",
  "uid": "F5"
}
```

## Result

`kind`, `module`, `teeth`, `transverse_module`, `pressure_angle`, `circular_pitch`; `bore_diameter` (given, or a seated or placed gear's from its shaft at the timeline marker, with `shaft_diameter` and the `seat` as `seat_frame` gives it); `hub_diameter` (given or worked out) and `computed` (`["hub_diameter"]` when worked out); `pitch_diameter`, `base_diameter`, `outside_diameter`, `root_diameter`, `tooth_thickness` (at the pitch circle), `undercut`, `form_diameter` (where the involute starts), `helix_angle`, `lead` (external gears); a ring's `inside_diameter`, `space_width`; a rack's `pitch_line_length`, `length`; a bevel gear's `pitch_angle`, `cone_distance`, `virtual_teeth`, `mate_teeth`, `mate_pitch_angle`, `shaft_angle`, `ratio` (its mate's teeth to its own), `mean_cone_distance`, `tooth_form` (`spherical_involute` for such teeth and a spiral bevel gear's), a spiral bevel gear's `spiral_angle` and `hand` (`left` or `right`), `outside_diameter` where its tips meet the back cone; cycloidal teeth's `tooth_form`, `addendum_rolling_diameter` and `dedendum_rolling_diameter` (listed in `computed` when worked out), without `pressure_angle`, `base_diameter`, `undercut` and `form_diameter`; a worm's `module` (axial), `normal_module`, `axial_pitch` (also `circular_pitch`), `starts`, `lead`, `lead_angle`, `diameter_factor`, `thread_thickness` (axial, at the pitch circle), with its pair `mate_teeth`, `mate_pitch_diameter`, `mate_outside_diameter`, `mate_face_width` (in `computed` when worked out), `centre_distance` and `ratio`; a worm wheel's `module` (transverse), `normal_module`, `lead_angle` and `helix_angle` (both the lead angle); a throated one's `throated`, `worm_starts`, `throat_diameter` (its tips in the middle plane), `outside_diameter` (at its faces), `root_diameter` (in the middle plane), `throat_radius` and `centre_distance` (its worm's), without `base_diameter`, `undercut` and `form_diameter`; a crown gear's `pitch_diameter`, `tooth_thickness`, `inside_diameter` and `outside_diameter` (the teeth's ends), `max_face_width` (the longest its pinion allows), `height` (its back to its tips), `mate_teeth`, `mate_pitch_diameter`, `mate_outside_diameter`, `mate_axis_height` (the pinion's axis above its back), `ratio`, with its pair `mate_face_width` (in `computed` when worked out), without `transverse_module`; a lantern gear's `pins`, `pitch_diameter` (the pins' circle), `pin_diameter`, `inside_diameter` (inside the pins), `outside_diameter` (the discs'), `rim` (the discs' thickness), `length` (its pins and discs along the axis), `pin_diameter` and `rim` in `computed` when worked out, without `transverse_module` and `pressure_angle`; a lantern gear's driver's `tooth_form`, `pitch_diameter`, `outside_diameter`, `root_diameter`, `tooth_thickness` (at the pitch circle), `mate_teeth` (the pins), `mate_pitch_diameter`, `pin_diameter` (in `computed` when worked out), `contact_ratio` (in pitches), without `transverse_module` and `pressure_angle`; a hypocycloid disc's `lobes` (also `teeth`), `pins`, `pin_circle_diameter`, `pin_diameter`, `eccentricity`, `outside_diameter` (its tips'), `root_diameter` (its valleys'), `ratio` (its lobes), with output holes `output_holes`, `output_circle_diameter`, `output_pin_diameter` and `output_hole_diameter`, with its pair `centre_distance` (the eccentricity), `rim` (the ring's wall), `mate_outside_diameter` and `mate_inside_diameter` (the pin ring's), `pin_diameter`, `eccentricity`, `output_circle_diameter`, `output_pin_diameter` and `rim` in `computed` when worked out, without `transverse_module` and `pressure_angle`; `section_area` (the transverse section's, without bore and hub); with `mesh_with` `centre_distance` (a crown gear's mesh: `pitch_plane_distance`, the pinion's axis from the crown's pitch plane), `mate`, `ratio`, `pitch_radii`; `error` when the values make no gear

## Also described in

- [Seats on shafts](../topics/seats-on-shafts.md)
- [Placement by picked geometry › The `at` placement](../topics/placement-by-picked-geometry.md#the-at-placement)
- [Printed fit parameters](../topics/printed-fit-parameters.md)
