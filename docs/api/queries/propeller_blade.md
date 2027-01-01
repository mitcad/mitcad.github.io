# `propeller_blade`

Gives what a Propeller is, or the previewed one: its blades, their spacing, rotation and direction, hub, bore and diameter, where the tip starts, the widest section, each station's radius, chord, thickness, blade angle, edges and outline, and the section at each of the radii asked for.

A query of [Propeller: a hub and equal blades › The blade in numbers](../topics/propeller-a-hub-and-equal-blades.md#the-blade-in-numbers). Asked as `{"query": "propeller_blade", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "propeller_blade",
  "radii": [
    60,
    100
  ],
  "uid": "F1"
}
```

## In the reference

The `propeller_blade` query gives a propeller's sizes, directions, stations and the section at any radius between the hub and the start of the tip:

```json
{"query": "propeller_blade", "uid": "F1", "radii": [60, 100]}
```

With `"preview": true` instead of `uid` it is of the previewed definition, whose preview report has the same as `propeller`.

| Field | Meaning |
|---|---|
| `blades`, `rotation`, `diameter`, `hub_diameter`, `hub_length`, `bore_diameter`, `spacing_deg` | as defined (mm), the angle between two blades |
| `used_as`, `wind_direction` | only of a wind turbine: that it is one, and where the wind blows to |
| `center`, `axis`, `blade_direction`, `motion` | the middle of the hub, the way it pulls (of a wind turbine: where the wind comes from), along the first blade, and the way that blade moves |
| `root`, `tip`, `tip_start_radius` | where the first blade's axis leaves the hub and ends, and where its tip starts |
| `widest`, `sections` | a section: `radius`, `radius_ratio`, `chord`, `thickness`, `blade_angle_deg`, and `sweep` and `lean` where they are not 0; the longest chord's, and those at `radii` |
| `stations` | the same of each station with its `id`, `name`, `center`, `leading_edge`, `trailing_edge` and `outline`, points in the component's coordinates |
| `uid`, `name`, `status`, `error` | the feature |

## Also described in

- [Propeller: a hub and equal blades › A propeller in a propeller study](../topics/propeller-a-hub-and-equal-blades.md#a-propeller-in-a-propeller-study)
- [Fan: axial, ducted and blower › A fan in numbers](../topics/fan-axial-ducted-and-blower.md#a-fan-in-numbers)
