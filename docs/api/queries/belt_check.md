# `belt_check`

Checks a belt for two pulleys already made: the center distance from their axes and the belt lengths that fit.

A query of [Placement by picked geometry › Belt Drive](../topics/placement-by-picked-geometry.md#belt-drive). Asked as `{"query": "belt_check", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `pulleys` |  |  |  | no | (two pulley features of one component, as built), optional `belt_lengths` |
| `whole_teeth` |  |  |  |  | (false) |
| `belts` |  |  |  |  | (3) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "pulleys": [
    "F4",
    "F7"
  ],
  "query": "belt_check"
}
```

## Result

the same check for a pair of pulleys already made, from their axes as built (their mount frames `bore`): `center_distance`, `axial_offset`, `warning` (as `belt_drive`'s, the opposite axes included), `belt_length`, `belt_teeth`, `wrap_angles`, `teeth_in_mesh`, `catalogue`, `belts` with their `travel` and `fit`, `fit` (the first belt's); an error when the pulleys share no belt (different profiles, overlapping pitch circles) or their axes are not parallel

## In the reference

Verdict. Each belt has a `fit` from its travel: `ok` within 0.5 mm either way (it goes on as the axes are; MitCad's default), `tensioner` when it fits further apart (longer than the path: the axes move apart by the travel, or a tensioner takes up the slack), `short` when it fits only closer (shorter than the path: the axes must move closer by the travel). A candidate's and `belt_check`'s `fit` is its first belt's.

**A belt check kept with a pulley.** A pulley may keep its belt with an earlier pulley feature checked: `"belt_check": {"pulley": "F3"}` in its definition. It places nothing and changes no geometry; it is a relation the design keeps (saved and loaded with the definition, a reference to the other pulley by its uid as `belt_with`'s, so a rename does not break it and the other pulley is not deleted under it). `pulley_values` of the pulley (by `uid`, as built) then has `belt_check` ([pulley](../topics/pulleys.md#pulley)).

## Also described in

- [Pulleys › pulley](../topics/pulleys.md#pulley)
- [Placement by picked geometry › Meshes and belts from placed parts](../topics/placement-by-picked-geometry.md#meshes-and-belts-from-placed-parts)
- [Placement by picked geometry › Belt Drive](../topics/placement-by-picked-geometry.md#belt-drive)
