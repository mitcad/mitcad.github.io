# `gear_pair`

Designs a pair of gears for a ratio between two placements (their teeth, module and center distance), without changing anything.

A query of [Placement by picked geometry › Gear Pair](../topics/placement-by-picked-geometry.md#gear-pair). Asked as `{"query": "gear_pair", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `first` |  |  |  |  |  |
| `second` |  |  |  |  | (`at` placements of the two gears, or `{"seat": …}`, below) |
| `ratio` |  |  |  | no | (z2 / z1, the first gear's speed over the second's; more than 0), optional `kind` (`spur` or `helical`; both without it; `crown`, below) |
| `pressure_angle` | value | rad |  |  | (radians, 20 degrees) |
| `modules` | value | mm |  |  | (`[min, max]` mm; from 0.5 mm without it) |
| `second_series` |  |  |  |  | (false) |
| `min_teeth` |  |  |  |  | (12, at least 5) |
| `max_teeth` |  |  |  |  | (200) |
| `ratio_tolerance` |  |  |  |  | (relative, 0.02) |
| `max_profile_shift` |  |  |  |  | (0.5) |
| `max_helix_angle` | value | rad |  |  | (radians, 30 degrees, at most 45) |
| `limit` |  |  |  |  | (20) |
| `tooth_form` |  |  | `rolling circles make` | no | (`cycloid`: exact and helix fits only, no profile shifts, the counts the default rolling circles make; not with `pressure_angle` or `max_profile_shift`; `lantern`: exact fits only, the fewer teeth a… |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "first": {
    "axis": "F5"
  },
  "query": "gear_pair",
  "ratio": 2,
  "second": {
    "axis": "F6"
  }
}
```

## Result

`center_distance` (`a`), `axial_offset` (the second placement's origin from the first's along the first's axis: the gears' planes should overlap), `warning` (when the second axis points the opposite way from the first: `the second axis points the opposite way from the first: the gears would be built from their placements in opposite directions; flip one, or pick its shaft nearer its other end, so that both point the same way`, and then no other, since `axial_offset` is measured from the wrong end; else when `axial_offset` is 0.0005 mm or more: `the second placement lies 5 mm along the axis from the first: put the gears in one plane so that they mesh across their face width`), `candidates`: `module`, `teeth` (`[z1, z2]`), `ratio` (z2 / z1), `ratio_deviation` (relative: ratio / asked - 1), `fit`, `undercut` (`[bool, bool]`), `corrected` (shifts against undercut added to the fit's own: an `exact` pair so is "exact, corrected"), `profile_shift` (`[x1, x2]`, when either is not 0), `helix_angle` (with `helix`), `first` and `second` (the gear fields to merge into each gear's definition: `kind`, `module`, `teeth`, `pressure_angle` (`tooth_form` instead for cycloidal teeth), `profile_shift`, `helix_angle`, `left_handed` as they apply); an error when the axes are not parallel or meet. With `kind: crown` (Crown pairs above; optional `face_width`, the crown's teeth's length along its radius, 10 mm; not with `tooth_form`, `max_profile_shift`, `max_helix_angle` or a `seat` for the second): `pinion_axis_height` (h), `mesh_angle` (radians), `candidates` with `module`, `teeth` (`[crown, pinion]`), `ratio` (pinion / crown), `ratio_deviation`, `fit` (`exact`), `undercut` (`[false, pinion]`), `corrected` (false), `rim`, `max_face_width`, `mesh_angle`, `first` (`kind: crown`, `module`, `teeth`, `mate_teeth`, `rim`, `face_width`, `pressure_angle`) and `second` (`kind: spur`, `module`, `teeth`, `face_width` (the crown's and two modules), `pressure_angle`); an error when the axes are not square, do not meet, or cross behind the crown's back. `face_width` is refused without `kind: crown`

## Refusals and errors

- `face_width` is refused without `kind: crown`

## In the reference

The `gear_pair` query takes two placements (the gears' axes) and a ratio and lists the gears that fit. The centre distance `a` is the axes' distance (they must be parallel). It goes through the standard modules (ISO 54 series I from 1 mm up, and below 1 mm the DIN 780 series 1 values 0.3 to 0.9; `second_series` adds ISO 54 series II) and, for each, through the tooth counts `z1` from `min_teeth` up with `z2` the whole numbers nearest `z1 * ratio`, within `ratio_tolerance`. Each candidate fits in one of three ways:

- `exact`: `m (z1 + z2) / 2 = a` (within 1e-6 mm), spur teeth;
- `profile_shift`: spur teeth whose centre distance with the profile shifts' working pressure angle is `a`: `inv(aw) = inv(alpha) + 2 tan(alpha) (x1 + x2) / (z1 + z2)`, `cos(aw) = m (z1 + z2) cos(alpha) / (2 a)`. A positive sum goes more to the gear with fewer teeth, a negative one more to the other (each gear's share in proportion to the other gear's teeth, or to its own when negative); each `x` within `max_profile_shift` and -1 to 0.8;
- `helix`: helical teeth whose helix angle makes `a` exact: `cos(beta) = m (z1 + z2) / (2 a)`, beta from 5 degrees to `max_helix_angle`; the first gear right-handed, the second left-handed.

## Also described in

- [Placement by picked geometry › Gear Pair](../topics/placement-by-picked-geometry.md#gear-pair)
- [Placement by picked geometry › Belt Drive](../topics/placement-by-picked-geometry.md#belt-drive)
