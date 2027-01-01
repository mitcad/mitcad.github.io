# `simulation_blade`

Gives the blades MitCad finds on a propeller or a wind turbine study's bodies, before any solve: their count, diameter, where they begin, the axis, the direction of rotation and of the thrust or the wind, and by radius the chord, twist, thickness and section's outline, with what to check in words.

A query of [Simulation: propeller performance](../topics/simulation-propeller-performance.md). Asked as `{"query": "simulation_blade", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "simulation_blade",
  "study": "Propeller1"
}
```

```json
{
  "query": "simulation_blade",
  "study": "WindTurbine1",
  "wind_turbine": {
    "wind_from_other_side": true
  }
}
```

## Refusals and errors

- A study of another kind refuses it (`Bracket: only a propeller study takes a propeller's operating point`).
- What is no propeller is refused in words: no separate blades around the axis (`pick the axis the propeller turns about`), blades that are not alike or not evenly spaced, a ring that closes their tips, a body that is not closed.
- Studies with beams or shells and topology studies refuse both; an optimized infill refuses `rotation`, as the part's weight changes with its infill.
- Blade tips faster than 0.7 times the speed of sound are refused.

## In the reference

A study of the kind `propeller` gives the thrust, the torque and the shaft power of a modelled open propeller in air, standing still and in flight, at a rotation speed. MitCad finds the blades on the study's bodies itself: their number, the axis, the direction of rotation, and the chord, the twist and the section at each radius. The bodies may be solids or meshes, the hub and the blades one body or several. It needs no material, support, load or mesh.

```json
{"cmd": "add_simulation_study", "kind": "propeller", "bodies": ["Propeller"],
 "propeller": {"rotation_speed": 6000, "flight_speed": 8}}
```

`propeller` is the operating point and what may be set right about the blades found; the whole object replaces the study's in `edit_simulation_study`. A study of another kind refuses it (`Bracket: only a propeller study takes a propeller's operating point`).

| Field | Meaning | When left out |
|---|---|---|
| `rotation_speed` | rpm, up to 200,000 | 0: not set; Check says so |
| `flight_speed` | the speed along the axis, m/s, up to 240 | 0: standing still |
| `height` | above the sea, m (−500 to 20,000) | 0 |
| `temperature` | the air's there, °C (−90 to 60) | 15 |
| `axis` | `{origin, direction}` in the design's coordinates (mm) | found: a round face's axis through the bodies' center, else a principal axis of their volume |
| `reverse` | it turns the other way than the blades' edges tell | false |
| `blade_start` | where the blades begin, mm from the axis | found: the first radius where only separate blades are left |

`simulation_blade` gives the blades found, before any solve:

```json
{"query": "simulation_blade", "study": "Propeller1"}
→ {"study": "Propeller1", "blades": 2, "diameter": 254.6, "blade_start": 14.0,
   "rotation": "clockwise", "axis": {"origin": [0, 0, 0], "direction": [1, 0, 0]},
   "thrust_direction": [1, 0, 0],
   "stations": [{"radius": 14.6, "chord": 16.7, "twist": 59.9, "thickness": 0.13,
                 "camber": 0.048, "zero_lift": -5.3, "outline": [[1, 0.015], …],
                 "section": [[-3.1, 6.9, 12.9], …]}, …],
   "notes": []}
```

`rotation` is seen from behind, looking the way the propeller pulls. `chord` is in mm, `twist` in degrees to the plane of rotation, `thickness` and `camber` are shares of the chord, `zero_lift` the angle of attack without lift (degrees), `outline` the section with its chord from 0 to 1 and `section` the same points where they lie on the first blade (mm, the design's coordinates). The edge nearer a section's thickest part leads; a bent plate, as thick all along, pulls to the side it is bent to, and its edge on that side leads. A flat plate leads with its round edge where the other one is cut off square. `notes` say in words what to check: a rear edge over half as thick as the front one among them. What is no propeller is refused in words: no separate blades around the axis (`pick the axis the propeller turns about`), blades that are not alike or not evenly spaced, a ring that closes their tips, a body that is not closed.

`solve_simulation_study` calculates it (with `cache` and `report`; it has no mesh to write with `vtk`), `simulation_check` names a rotation speed not set and bodies that are gone, and `simulation_results` gives:

- `thrust` (N), `torque` (N·m) and `power` (W); in flight `efficiency` (0 to 1), standing still `figure_of_merit` (the other is null); the coefficients `ct` = T/(ρ n² D⁴) and `cp` = P/(ρ n³ D⁵) and the `advance_ratio` V/(n D);
- `tip_mach`, `reynolds` (at 75 % of the radius) and `stalled` (the share of the blades' length whose air has separated);
- `rotation_speed`, `flight_speed` and `air` (`density` kg/m³, `viscosity` Pa·s, `speed_of_sound` m/s);
- `blades`, `diameter`, `blade_start`, `rotation`, `axis`, `thrust_direction` and `notes`, as `simulation_blade` gives them;
- `stations`: 50 rings of a blade, each with its `from`, `to` and `radius` (mm), `thrust_per_length` and `drag_per_length` (N/m of one blade, along the axis and against the rotation), `angle_of_attack` (degrees), `reynolds` and `stalled`;
- `curve`: 40 rows from standing still to the speed where the thrust ends, each `flight_speed`, `advance_ratio`, `thrust`, `torque`, `power`, `ct`, `cp`, `efficiency`; `end_speed` is that speed, null when the blade tips reach the method's limit first;
- `warnings`, what makes these numbers less sure (much of the blade stalled, a low Reynolds number, a propeller that brakes), and `limits`, what the method leaves out, in words.

`simulation_field` colors the bodies by `thrust_per_length` (the default) or `angle_of_attack`, 0 in the hub. `simulation_studies` gives a solved study's `propeller_results` (`thrust`, `torque`, `power`, `current`). The results folder keeps them in `<key>.propeller.json`, counted and cleared with the other results; the key follows the shapes, their places and the operating point, not the study's name or the materials.

**Strength.** Two loads of the other kinds belong to a body that turns:

```json
{"cmd": "add_simulation_study", "name": "Root", "bodies": ["Propeller"],
 "supports": [{"name": "Hub", "faces": ["F1:side(c1)"], "type": "fixed"}],
 "loads": [{"name": "Air", "type": "propeller", "study": "Propeller1"},
           {"name": "Spin", "type": "rotation", "speed": 6000,
            "axis": {"origin": [0, 0, 0], "direction": [1, 0, 0]}}]}
```

- `propeller`: what the air does to the blades at the operating point of the propeller study `study` names, on the bodies the two studies share: each ring's force at its quarter chord and its moment, spread over the blade's faces there, their sum kept on any mesh. The propeller study is calculated first when it is not, and a change of it makes these results out of date. One blade may be analyzed alone; it carries its own load.
- `rotation`: the centrifugal force `ρ ω² r` of every body turning about `axis` at `speed` (rpm). The materials need their density.

Neither names faces or takes a coordinate system. Studies with beams or shells and topology studies refuse both; an optimized infill refuses `rotation`, as the part's weight changes with its infill.

**Method.** Blade element momentum theory: at each radius one equation in the inflow angle, with the losses at tip and hub, solved in a bracket, standing still as in flight. Each section's lift and drag over every angle come from its own outline (thin airfoil theory, a drag and a highest lift fitted to wind tunnel tests of airfoils, a flat plate's past stall), with the delay of stall by the rotation and the air's compressibility.

Limits, also in `limits`: an estimate for an open propeller with the wind straight along its axis, thrust and shaft power mostly within 30 % of twelve measured model propellers of 9 in, at some points about 35 % off, so leave a margin when choosing a motor; blades swept back in their plane counted as straight ones (thrust about 5 % too high with tips swept by 45 degrees); rigid blades; nothing behind or in front of the propeller; no ducts, propellers behind each other, wind from the side, descent into the propeller's own wake, noise or water. Blade tips faster than 0.7 times the speed of sound are refused.

## Also described in

- [Propeller: a hub and equal blades › A propeller in a propeller study](../topics/propeller-a-hub-and-equal-blades.md#a-propeller-in-a-propeller-study)
- [Simulation: wind turbine performance](../topics/simulation-wind-turbine-performance.md)
