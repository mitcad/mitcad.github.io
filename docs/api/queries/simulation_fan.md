# `simulation_fan`

Gives the fan MitCad finds on a fan study's bodies, before any solve: whether it is axial or a blower, its blades, diameter, gap, axis and direction of rotation, an axial rotor's chord and angle by radius with its duct, a wheel's blade angles and widths with its spiral, and what to check in words.

A query of [Simulation: fan performance](../topics/simulation-fan-performance.md). Asked as `{"query": "simulation_fan", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "fan": {
    "gap": 0.5
  },
  "query": "simulation_fan",
  "study": "Fan1"
}
```

## Refusals and errors

- A study of another kind refuses it.
- An axial rotor needs its duct: a study without the housing's body is refused in words until `gap` is given, and then a plain duct with a rounded inlet is taken.
- Refused in words: no rotation speed, no fan found (with the reason for each kind), a rotor or a wheel that touches its housing, a housing round a wheel that is no spiral or has no lid, blade tips faster than 0.7 times the speed of sound.

## In the reference

A study of the kind `fan` gives the pressure a modelled fan makes over its flow at a rotation speed, with its shaft power and efficiency, and the thrust with which a rotor in a duct stands. It takes axial rotors in a duct or a frame, ducted fans and blowers, made by [Fan](../topics/fan-axial-ducted-and-blower.md) or in any other way. Add the rotor and its housing: a blower's lid too.

```json
{"cmd": "add_simulation_study", "kind": "fan", "bodies": ["Rotor", "Frame"],
 "fan": {"rotation_speed": 2000}}
```

MitCad finds which body turns: the smallest one with blades. The rotor has to be one body. Round an axial rotor it reads the duct beside the tips, its gap, a ring at the tips, how round the inlet is, the free area of the outlet and the vanes or struts; round a blower's wheel the spiral, its tongue, its smallest section and its outlet. The spiral tells which way the wheel turns, also when its blades lean forward.

`fan` is the operating point and what may be set right about the fan found; the whole object replaces the study's in `edit_simulation_study`. A study of another kind refuses it.

| Field | Meaning | When left out |
|---|---|---|
| `rotation_speed` | rpm, up to 200,000 | 0: not set; Check says so |
| `gap` | between the rotor and what it runs in (mm): round an axial rotor's tips, or at the inlet of a blower's wheel | read off the housing |
| `axis` | `{"origin", "direction"}` the rotor turns about, in the design's coordinates | found |
| `reverse` | it turns the other way than found | false |
| `height`, `temperature` | the height above the sea (m) and the air's temperature there (°C) | 0 and 15 |

An axial rotor needs its duct: a study without the housing's body is refused in words until `gap` is given, and then a plain duct with a rounded inlet is taken. A wheel without a housing blows into free air.

`simulation_fan` tells the fan found before any solve, as `fan`; with `fan` in the query it tells it for those values in place of the study's own: `{"query": "simulation_fan", "study": "Fan1", "fan": {"gap": 0.5}}`.

- `fan_type` (`axial` or `radial`), `axis`, `blades` (splitters included), `diameter` (a ring at the tips included), `inner_diameter` (where the blades begin), `gap` (mm), `rotation` (`clockwise` or `counterclockwise`, seen from behind, looking to where the air comes from), `air_direction` (the way the air enters), `entry` (the point of the axis where it does, before the rotor and its housing) and `notes`, what to check, in words;
- `axial`, null for a blower: `stations` (by `radius`, mm: the `chord`, mm, and the blade's `angle` to the plane of rotation, degrees), `ring_width`, `duct_diameter`, `outlet_area` (mm²), `vanes` (`count`, `behind` the rotor or in front of it) and `duct_modelled`;
- `radial`, null for an axial fan: `inlet` and `outlet` of the blades (`diameter`, `width`, `thickness`, mm, and `angle`, degrees from the circle about the shaft: over 90 curved forward), `shroud` (`closed` or `open`), `splitters_from` (the diameter at which every second blade begins) and `spiral` (`tongue_gap`, `throat_area`, `outlet_area`, `width`, `outlet_direction`; null without one).

Refused in words: no rotation speed, no fan found (with the reason for each kind), a rotor or a wheel that touches its housing, a housing round a wheel that is no spiral or has no lid, blade tips faster than 0.7 times the speed of sound.

`simulation_results` gives:

- `curve`: 25 rows by rising flow, from a tenth of the largest to the one at which the pressure ends: `flow` (m³/h), `pressure` (Pa, static, at the outlet over the air's own), `total_pressure` (with the energy of the speed through the outlet), `shaft_power` (W), `torque` (N·m) and `efficiency` (%, by the static pressure);
- `best`: the row with the highest efficiency; `free_flow` and `highest_pressure`: the curve's ends;
- `standing`, null for a blower: the fan blowing into free air with nothing before it: `thrust` (N), `flow`, `speed` (of the jet, m/s), `shaft_power`, `torque` and `figure_of_merit`;
- `cooling_curve`: rows of flow and pressure as a cooling study's fan takes them (below);
- `fan` as above, `rotation_speed`, `air`, `tip_mach`, `units`, `warnings` and `limits`.

There is no `simulation_field`. `simulation_studies` gives a solved study's `fan_results` (`flow`, `pressure`, `shaft_power`, `efficiency`, `free_flow`, `thrust`, `current`). The results folder keeps them in `<key>.fan.json`.

**In a cooling study** a fan names a fan study in place of its `curve`:

```json
{"cmd": "edit_simulation_study", "name": "Cooling1", "cooling": {
  "heat": [{"body": "Chip", "power": 5}],
  "fans": [{"name": "Fan", "face": "F1:side1", "study": "Fan1"}]}}
```

The cooling's solve takes the curve the fan study has with the design as it is, and solves the fan study first when it has no current results; a change of the fan puts the cooling out of date. A cooling study's curve must not rise with the flow: below the flow with the fan's highest pressure, where the blades stall, that pressure stands. A fan study deleted or renamed later is told by Check.

An axial rotor goes by the propeller study's blade elements in a duct that holds the flow, a blower by the pump study's balance of losses with air as the liquid. Left out: noise, grilles and filters, what stands before the inlet, a blower's second inlet, several rotors behind each other and the motor's losses.

### Implementation of the fan study
