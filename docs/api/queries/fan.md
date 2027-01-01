# `fan`

Gives what a Fan is, or the previewed one: its kind and bodies, where each blade stands, the hub, the opening and the gap round the rotor, the swept and the outlet area, a wheel's and a spiral housing's sizes, the ways it turns and the air goes, and notes such as blade counts with a common factor.

A query of [Fan: axial, ducted and blower › A fan in numbers](../topics/fan-axial-ducted-and-blower.md#a-fan-in-numbers). Asked as `{"query": "fan", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "fan",
  "uid": "F1"
}
```

## In the reference

```json
{"query": "fan", "uid": "F1"}
```

With `"preview": true` instead of `uid` it is of the previewed definition, whose preview report has the same as `fan`. The blades' sections come from [`propeller_blade`](../topics/propeller-a-hub-and-equal-blades.md#the-blade-in-numbers), and the [station commands](../topics/propeller-a-hub-and-equal-blades.md#station-commands) work on an axial and a ducted fan too.

| Field | Meaning |
|---|---|
| `kind`, `rotation`, `parts`, `diameter`, `blades`, `hub_diameter`, `hub_length`, `tip_ring`, `stator_blades` | as defined (mm), and the bodies it makes |
| `blade_angles_deg`, `evenly_spaced` | where each blade stands from the first one. Uneven ones are balanced: the blades' center of mass lies on the shaft |
| `opening_diameter`, `tip_gap` | the opening the rotor turns in |
| `swept_area`, `outlet_area` | mm²: between the hub and the diameter, and the free area at the end of a duct or a spiral's outlet |
| `wheel`, `scroll` | a blower's sizes; `scroll.start_radius` and `end_radius` are the spiral's inside at the tongue and after its turn, `outlet` the middle of the outlet's end |
| `center`, `axis`, `blade_direction`, `motion`, `back`, `front` | the middle of the hub, the way to where the air comes from, along the first blade, the way it moves, and the rotor's ends on the shaft, a spinner's as its whole tip even where the bore cuts it off |
| `flow` | the way the air leaves; not there of a wheel without a housing |
| `notes` | what is worth knowing and no error: rotor and stator blade counts with a common factor, which makes the tone louder |
| `uid`, `name`, `status`, `error` | the feature |

## Also described in

- [Simulation: fan performance](../topics/simulation-fan-performance.md)
