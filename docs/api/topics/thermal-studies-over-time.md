# Thermal studies over time

A study of the kind `thermal` with `over_time` is solved from a starting temperature to an end time; without it, or with `false`, it is steady as [above](../topics/thermal-simulation-studies.md). Times are in seconds, temperatures in °C.

```json
{"cmd": "add_simulation_study", "name": "Cooling", "kind": "thermal", "bodies": ["Body1"],
 "thermal": [
   {"name": "Air", "bodies": ["F1.b0"], "type": "convection", "coefficient": 25, "ambient": 20},
   {"name": "Coil", "type": "heat_generation", "power": 50000,
    "time_table": [[0, 1], [600, 1], [600, 0]]}],
 "over_time": {"end": 3600, "start": 20}}
{"cmd": "edit_simulation_study", "name": "Cooling", "over_time": false}
{"query": "simulation_results", "study": "Cooling", "time": 600}
{"query": "simulation_field", "study": "Cooling", "quantity": "time_to_reach", "reach": 60}
```

- **`over_time`** (`add_simulation_study`, `edit_simulation_study`; the whole object replaces the study's): `end`, the end time; `step`, a fixed time step (left out: chosen by an error estimate, 0.1 % of the range of temperatures); `start`, the temperature every body starts from (default 20), or `start_study`, a steady thermal study whose conditions are solved on this study's mesh for it. A change to another kind drops it.
- **`time_table`** of a thermal condition: rows of a time (never falling) and a factor (0 or more), linear between them, the first and the last held before and after; two rows of one time are a jump. The factor multiplies a flux, a power, a convection's coefficient and an emissivity (at most 1 with it). A fixed temperature goes from the place's starting temperature (0) to the condition's (1), and the place is let go for as long as the factor stays 0. Without a table a condition is constant. A steady study does not read the tables.
- **`temperatures.time`** of a thermal stress study: the time whose temperatures it takes when its thermal study goes over time; the end time when left out.
- **Check:** each body's material needs its density and its specific heat (`body Body1: specific heat not given for Steel`), the starting study must be there and steady, and a chosen time within the thermal study's. A study over time needs no condition that sets a temperature level.
- **Results** (`simulation_results`, the solve's answer): `thermal` is of the last time solved, or of the query's `time` (between the solved ones, linear between the kept times), with `time` and `over_time`: `end`, `completed` (false when it was cancelled on the way), `automatic`, `steps`, `first_order_steps`, `step_range`, `factorisations`, the kept `times`, the `highest` and the `lowest` temperature of the whole time (`value`, `time`, `at`), `stored` (J, what the bodies hold more than at the start), `brought` (J by condition, their sum is `stored`) and `probes` (the study's, each with its `temperatures` at the kept times, null outside the bodies) and `warnings` (typed steps far too long, in words). A probe (`at`) adds `over_time`, rows of `time` and `temperature`.
- **Field** (`simulation_field`): `time` for a temperature or a heat flux (the last one when left out), given back as `time` with the study's `end`. The quantity `time_to_reach` with `reach` (°C) is the time (s) each place first has that temperature, from below or above; `not_reached` counts the nodes that never do, which are valued with the last time.
- **VTK file:** `solve_simulation_study` takes `time` for it, and `mitcad-cli simulate … --vtk <file> --time <seconds>`.
- **Cancel** keeps the steps solved: the results are shown as they are, and Solve solves again. At most 200 times are kept (fewer of a mesh of more than 100 000 nodes, at least 10): every second one goes when there are more, and `steps` says how many were solved.
- **Key:** the results key also follows the end, the step and the start, the tables, the heat capacities and the starting study's own key.
- **Not part of it:** melting and boiling, and values that change with the temperature.
