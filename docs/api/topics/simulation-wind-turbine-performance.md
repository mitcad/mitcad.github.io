# Simulation: wind turbine performance

A study of the kind `wind_turbine` gives what a modelled open rotor takes from a steady wind along its axis: shaft power, torque and thrust at a wind and a rotation speed, its best rotation speed and the torque it starts with. MitCad finds the blades on the study's bodies as in a [propeller study](../topics/simulation-propeller-performance.md), and the side the wind comes from: the one from which it gives the rotor more power with its leading edges ahead. The bend of a plate as thick all along does not tell its leading edge here: it is the round edge where the other one is cut off square, and `notes` ask to check the direction then, and when both edges are alike.

```json
{"cmd": "add_simulation_study", "kind": "wind_turbine", "bodies": ["Rotor"],
 "wind_turbine": {"wind_speed": 8, "rotation_speed": 450}}
```

`wind_turbine` is the operating point and what may be set right about the rotor found; the whole object replaces the study's in `edit_simulation_study`. A study of another kind refuses it.

| Field | Meaning | When left out |
|---|---|---|
| `wind_speed` | m/s, up to 100 | 0: not set; Check says that there is no wind |
| `rotation_speed` | rpm, up to 200,000 | 0: not set; Check says so |
| `wind_from_other_side` | the wind comes from the other side than the one found | false |
| `height`, `temperature`, `axis`, `reverse`, `blade_start` | as in a propeller study | as there |

`simulation_blade` answers as for a propeller study, with these differences:

- `wind_direction`, where the wind blows to, in place of `thrust_direction`;
- `rotation` is seen from behind the rotor, looking into the wind;
- `twist` is positive with the leading edge turned into the wind; `camber`, `zero_lift` and the y of `outline` are positive down the wind, the side to which a wind turbine's blade bulges. `notes` say when it bulges the wrong way;
- with `wind_turbine` in the query it tells the blades and the wind's side for those values in place of the study's own, which stay as they are: `{"query": "simulation_blade", "study": "WindTurbine1", "wind_turbine": {"wind_from_other_side": true}}`.

Refused in words: no wind, no separate blades around the axis, a ring that closes their tips, blade tips faster than 0.7 times the speed of sound.

`simulation_results` gives:

- `power` (W, at the rotor's shaft; negative: it has to be driven), `torque` (N·m), `thrust` (N, down the wind), `power_coefficient` = P/(½ ρ V³ A), `thrust_coefficient` = T/(½ ρ V² A), `tip_speed_ratio` = Ω R/V, `stalled` (the share of the blades' length), `tip_mach` and `reynolds`;
- `starting_torque`: of the rotor standing still in this wind (N·m); negative: the wind turns it the wrong way;
- `best`: the rotation speed with the most power in this wind, a row as below; null when the rotor gives no power. `runaway_speed` (rpm): what it reaches when nothing holds it; null when the blade tips reach the method's limit first;
- `over_tip_speed_ratio` (this wind, from standing still on; `best` is a row of it), `over_wind` (this rotation speed) and `over_wind_at_best` (each wind's best rotation speed): rows of `wind_speed`, `rotation_speed`, `tip_speed_ratio`, `power`, `torque`, `thrust`, `power_coefficient` and `thrust_coefficient`;
- `stations`: rings of a blade with `from`, `to` and `radius` (mm), `power_per_length` (W/m of one blade), `thrust_per_length` and `drive_per_length` (N/m, down the wind and with the rotation), `angle_of_attack`, `reynolds` and `stalled`;
- `wind_speed`, `rotation_speed`, `air`, `blades`, `diameter`, `blade_start`, `rotation`, `axis`, `wind_direction`, `notes`, `warnings` and `limits`.

`simulation_field` colors the bodies by `power_per_length` (the default) or `angle_of_attack`. `simulation_studies` gives a solved study's `wind_turbine_results` (`power`, `torque`, `thrust`, `current`). The results folder keeps them in `<key>.wind-turbine.json`.

The method is the propeller study's blade element momentum theory, with Buhl's relation where the rotor is loaded beyond it. Left out: generator, gearbox and bearing losses, a tower, gusts, wind from the side, ducts, vertical axes and water.
