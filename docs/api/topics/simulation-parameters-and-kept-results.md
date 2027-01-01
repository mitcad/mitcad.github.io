# Simulation: parameters and kept results

A flow study (propeller, wind turbine, pump, external flow or aerodynamics) lists the design's parameters its user chose, changes them, keeps its results under names to compare, and solves a range of one or two of them. The same commands serve each of these kinds and a static study, whose numbers and whose range over an Aircraft Load's flight are in "Simulation: aircraft loads"; a study of any other kind is refused.

| Command | Fields | Result |
|---|---|---|
| `set_simulation_parameters` | `name`, `parameters` (names, at most 20, in place of those listed) | `parameters` |
| `change_simulation_parameters` | `name`, `values` (`{"Pitch": "160 mm"}`: a number in mm, radians or without a unit, or a text with units) | `changed` |
| `keep_simulation_result` | `name`, `result` (its name; the next free `Result 1` when left out) | `result` |
| `rename_simulation_result` | `name`, `result`, `new_name` | `result` |
| `delete_simulation_result` | `name`, `result` |  |
| `use_simulation_values` | `name`, and either `result` or `step` (of the last range, from 1) | `changed` |
| `solve_simulation_range` | `name`, `parameters` (one or two of `{parameter, first, last, steps}`), `cache`, `gpu` (true) | as `simulation_range` |

| Query | Fields | Result |
|---|---|---|
| `simulation_parameters` | `study` | `parameters`: `name`, `value`, `text`, `min`, `max`, `problem` |
| `simulation_comparison` | `study` | `present`, `rows` and the columns below |
| `simulation_range_estimate` | `study`, `parameters`, `gpu` | `steps`, `seconds`, `note` |
| `simulation_range` | `study`, `best_by`, `goal` (`highest`, `lowest`) | `solved`, `current`, `ended`, `steps`, `range`, `rows`, `best` and the columns below |

- **A parameter's change** is the ordinary parameter edit: the design itself changes, all values in one undo step, and the study's results are out of date. `changed` names every parameter whose value changed, those that follow among them. Refused in words: an unknown parameter, a text, a measured one, and one an expression drives (`Twist is driven by the expression “Pitch / 2”: change Pitch instead`). A listed parameter the design has lost stays listed, with its `problem`; a rename is followed.
- **Keep Result** stores what is compared, not a mesh or a flow field: the numbers, the curves, the warnings, the values of the study's parameters and its settings. It is saved with the design (at most 50 for each study), and a design without any is written as before. Refused without a result in this session, while the study is being solved, and when the result is out of date. Each of keeping, renaming and deleting is one undo step. A copy of a study lists its parameters and keeps nothing; another type of study drops the kept results.
- **Use These Values** puts the parameters' values of a kept result, or of a step of the range, back into the design in one undo step. It is refused whole where the design has one of them no more, an expression drives it now, or its limits do not take the value.
- **A range** is solved on a copy of the design: the design, its undo history and the study's present result stay as they are. Each parameter takes 2 to 50 evenly spaced values, at most 200 steps in all, the first parameter the slower one. The steps are solved one at a time, for an airflow too. A step whose design fails, or that cannot be solved, is a row with its `failure`. A cancelled range keeps its finished steps (`ended`: `running`, `done`, `cancelled`). The session keeps the last range of each study; it is not saved. With `cache` each step's results are read from the folder when it has them, and written to it. A step with the design an airflow study is already solved for in this session takes that result and is not solved again.
- **The estimate** comes before the start: `steps`, and `seconds` for all of them, from the study's last solve in this session (an airflow's from its cells). `seconds` is null, with a `note`, before there is anything to go by.
- **The columns** of a comparison and of a range have one value for each row, null where a row has none: `parameters` (`name`, `values` in mm, radians or plain, `texts`, `differs`), `settings` (`name`, `unit`, `values`, `differs`), `settings_differ`, `numbers` (`name`, `unit`, `values`) and `curves` (`name`, `unit`, `over`, `over_unit`, `lines` of `{x, y}`).
- **The rows** of a comparison are the kept results in the order they were kept (`name`, `kept`, `warnings`) and, while it is current, the present result last, without a name. `present` is `none`, `running`, `out_of_date` or `current`. A range's rows have `step`, `values`, `texts`, `failure`, `warnings` and `seconds`.
- **`best_by`** names a number (`efficiency`); `best` is then the `step` with its highest or lowest `value`. An unknown name is refused with the names there are.

The numbers by kind, in this order:

| Kind | Numbers | Curves |
|---|---|---|
| propeller | `thrust` (N), `torque` (N·m), `power` (W), `efficiency`, `figure_of_merit`, `ct`, `cp`, `advance_ratio`, `tip_mach`, `reynolds`, `stalled`, `end_speed` (m/s), `diameter` (mm) | over `flight_speed` (m/s) |
| wind turbine | `power` (W), `torque` (N·m), `thrust` (N), `power_coefficient`, `thrust_coefficient`, `tip_speed_ratio`, `starting_torque` (N·m), `best_rotation_speed` (rpm), `best_power` (W), `best_power_coefficient`, `runaway_speed` (rpm), `stalled`, `tip_mach`, `reynolds`, `diameter` (mm) | `power_coefficient` and `thrust_coefficient` over `tip_speed_ratio`; `power`, `power_at_best_speed` (W) and `best_rotation_speed` (rpm) over `wind_speed` (m/s) |
| pump | `flow` (m³/h), `flow_low`, `flow_high`, `head` (m), `pressure_rise` (bar), `shaft_power` (W), `efficiency` (%), `torque` (N·m), `npsh_low`, `npsh_high` (m), `specific_speed`, `throat_area` (mm²), `outlet_diameter` (mm) | over `flow` (m³/h) |
| airflow | `drag`, `lift`, `side`, `largest_across` (N), `drag_coefficient`, `lift_coefficient`, `side_coefficient`, `frontal_area` (mm²), `shedding_frequency` (Hz), `reynolds`, `cell_size` (mm) | the forces over `time` (s) |
| aerodynamics | `stall_speed` (m/s), `stall_angle` (°), `highest_lift`, `best_lift_to_drag`, `best_glide_speed`, `speed` (m/s), `lift_to_drag`, `drag` (N), `sink_rate` (m/s), `angle_of_attack`, `elevator` (°), `stability_margin`, `ahead_of_neutral_point` (mm), `neutral_point_spread` (mm, only when `neutral_spread` is there), `mass` (kg), `area` (mm²), `span` (mm) | over `angle_of_attack` (°) and over `speed` (m/s) |

A number a result does not have is left out: a propeller standing still has no efficiency.

```json
{"cmd": "set_simulation_parameters", "name": "Propeller1", "parameters": ["Pitch"]}
{"cmd": "solve_simulation_range", "name": "Propeller1",
 "parameters": [{"parameter": "Pitch", "first": "120 mm", "last": "180 mm", "steps": 5}]}
{"query": "simulation_range", "study": "Propeller1", "best_by": "efficiency"}
{"cmd": "use_simulation_values", "name": "Propeller1", "step": 4}
```

`mitcad-cli simulate <design> <study> --range "Pitch=120 mm:180 mm:5"` solves a range of a saved design whose study lists the parameter.
