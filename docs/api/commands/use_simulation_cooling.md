# `use_simulation_cooling`

Gives a thermal study the heat transfer coefficients a solved cooling study found: one convection for each face that gives heat to the air, on the bodies both studies have. What an earlier use of the same cooling study put in is replaced. One undo step.

A command of [Simulation: cooling](../topics/simulation-cooling.md). Run as `{"cmd": "use_simulation_cooling", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The cooling study; its results must be current |
| `thermal` | string |  |  | yes | The thermal study that takes the convections |
| `radiation` | boolean |  | `true` | no | Whether what the faces radiate is counted in their coefficients; false: the air's part only, for a thermal study with radiation of its own |

## Example

```json
{
  "cmd": "use_simulation_cooling",
  "name": "Cooling1",
  "thermal": "Thermal1"
}
```

## Result

study, conditions (the convections put in), replaced, faces, left_out (faces without one).

## Refusals and errors

- Cooling on another kind of study is refused, and changing the kind drops it.
- Both show the mean of the last window; `moment` `last` is refused.
- It answers `study`, `conditions`, `replaced`, `faces` and `left_out` (faces as warm as the air, warmed by it, or of a body the thermal study does not have), and is refused while the results are out of date.

## In the reference

The kind `cooling` gives the temperatures of bodies that give their heat to still or moving air: heat sinks, cases, boards, with or without a fan. It takes no support, load or mesh; `mitcad-flow` solves the air and the heat in cells (its README, "Cooling"). Each body's material needs its `thermal_conductivity`. Without a name it is `Cooling1`, `Cooling2`, ….

`add_simulation_study` and `edit_simulation_study` take `cooling`; the whole object replaces the study's, and a value left out takes its default:

| Field | Meaning | Default |
|---|---|---|
| `ambient` | the surrounding air's temperature, °C; walls and things around have it too | 20 |
| `height` | above the sea, m; thins the air | 0 |
| `wind` | `{"direction", "speed"}`: where it blows to, any length, and m/s | none: still air |
| `down` | where things fall to, in the design; warm air rises the other way | `[0, 0, -1]` |
| `heat` | the bodies that are heated: `{"body", "power"}` (W, made evenly in it) or `{"body", "temperature"}` (°C, held) | none |
| `emissivities` | `{"body", "emissivity"}`, 0 to 1 | 0.2 for metals, 0.9 for the rest |
| `fans` | `{"name", "face", "curve", "inward"}`: a flat face the fan blows through, its curve as rows of flow (m³/h) and pressure (Pa) with the flow rising, or in its place `"study"`, a [fan study](../topics/simulation-fan-performance.md) that gives it; it blows out of the face unless `inward` | none |
| `vents` | `{"name", "face", "open"}`: a flat face with holes and its open share, above 0 to 1 | none |
| `detail` | `quick`, `normal`, `fine`: 40, 64 or 100 cells across the bodies' middle dimension | `normal` |
| `cell_size` | the cells at the bodies, mm, in place of `detail` | none |

```json
{"cmd": "add_simulation_study", "kind": "cooling", "bodies": ["Case", "Chip"],
 "cooling": {"ambient": 30, "heat": [{"body": "Chip", "power": 12}],
             "fans": [{"name": "Fan", "face": "F1:side1", "curve": [[0, 25], [36, 0]]}],
             "vents": [{"name": "Grille", "face": "F1:side3", "open": 0.6}]}}
```

A `body` is a uid or a name. A body the study has in several places takes `occurrence` in `heat`, `fans` and `vents`: a heat without one is every placement's, a face without one the first's. Fans and vents are laid into the case's wall as it is modeled, closed: the study opens the wall there. Cooling on another kind of study is refused, and changing the kind drops it. Bodies that touch pass heat on as one piece.

**Check** (`simulation_check`) names a body without a conductivity, a fan's or vent's face that is on none of the study's bodies, a study that nothing heats, and a wind too fast.

**What it will take.** `simulation_cooling_estimate` `{study, gpu, cooling}` lays the cells out without solving, with `cooling` in place of the study's (which stays as it is): `cells`, `cell_size` (mm), `cells_across`, `memory` (bytes), `device`, `seconds` (the longest solve, from the last cooling on the same kind of device since MitCad was started; null before one), `power` (W), `area` (mm²), `height` (mm), `expected_warmth` (K, by a hand's rule, not a result), `warnings` (walls under two cells, gaps under four, that it is not checked) and `limits`.

**Solving.** `solve_simulation_study` without `load_case`; `gpu` false keeps it on the CPU. It ends when the temperatures have settled (the last two changes under 0.5 % of the warmth, what may still come under 1 %, the heat given within 1 % of the heat made), at the latest after the air has had time to pass the bodies 160 times. Stopped, it keeps what there is once the air has passed 8 times, and nothing before that; a stop while the cells are laid out ends it there. A prepared solve's progress has `cooling`: `travel`, `seconds_left` (at most) and `highest` (°C so far). `vtk` names a `.vtm` file; the cells' boxes and the surface, with `temperature`, are written beside it. The results folder keeps `<key>.cooling` files. The key follows the study's values, the bodies' shapes and places, and what they conduct and radiate.

**Results.** `simulation_results` has `analysis` `cooling` and `cooling`:

- `highest` (°C), `thermal_resistance` (K/W: the highest warmth over all the heat given), `power`, `to_air`, `radiated` (W), `balance` (heat given over heat made, less 1), `change` (between the last two windows, over the warmth), `ambient`;
- `bodies`: `body`, `heated` (`power`, `temperature`, `no`), `highest`, `mean` (°C), `power` (W made, or what keeps it at its temperature), `to_air`, `radiated`, `to_bodies` (W passed on to bodies it touches), `thermal_resistance`;
- `faces`: `body`, `face` (null when the design changed since), `area` (mm²), `mean` (°C), `to_air`, `radiated` (W), `coefficient` and `coefficient_with_radiation` (W/(m²·K), over the surrounding air; null where the face takes heat from air it is warmer than);
- `fans` and `vents`: `name`, `flow` (m³/h; a fan's the way it blows, a vent's out of its face) and `pressure` (Pa). A fan's two numbers are its operating point;
- `checked`, `settled`, `ended`, `travel`, `rayleigh`, `wind`, `reference_speed`, `cells`, `cell_size`, `cells_across`, `device`, `seconds`, `history` (`travel`, `highest`, `to_air`, `radiated`).

`warnings` and `limits` are beside it, in words. **`checked` is false for every result today:** the comparison with measured heat sinks has not run. It will be true only for heat sinks in still air like the measured ones.

With `at`, `probe` has the `temperature` there, in the air or in a body, and in the air `velocity`, `air_speed` (m/s) and `pressure` (Pa).

**Pictures.** `simulation_field` takes `temperature` (°C, the default), `air_speed` and `pressure`; `section` adds a plane, for the temperature through the bodies too. `simulation_flow_lines` gives each line's `temperatures` beside its `speeds`. Both show the mean of the last window; `moment` `last` is refused.

**In a thermal study.** `use_simulation_cooling` `{name, thermal, radiation}` gives the thermal study `thermal` a convection for each face with a coefficient, named `Cooling1 air 1` and on, with the surrounding air's temperature. What the face radiates is counted in it unless `radiation` is false: the thermal study then needs a radiation of its own. A second use replaces the first's; other conditions stay. One undo step. It answers `study`, `conditions`, `replaced`, `faces` and `left_out` (faces as warm as the air, warmed by it, or of a body the thermal study does not have), and is refused while the results are out of date. A face of a body in several places gets the mean by area.

```json
{"cmd": "use_simulation_cooling", "name": "Cooling1", "thermal": "Heat"}
```

**Limits**, also in the results and the report: the temperatures at the end, not the time it takes; the air's viscosity, conductivity and density are the surrounding air's; joints without resistance; surfaces radiate to the surroundings only, not to each other or inside a case; eddies smaller than the cells are left out; a fan blows evenly and straight; walls and gaps thinner than the cells are not seen as they are. Results cannot be kept and compared, and a parameter's range is not solved.
