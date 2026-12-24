# Thermal simulation studies

A thermal study is steady unless it has `over_time` ([below](../topics/thermal-studies-over-time.md)). Two more `kind`s of the studies above, with the same commands, queries, results folder and undo:

- **`thermal`:** steady conduction on the same quadratic tetrahedra, under the study's `thermal` conditions; it takes no supports, loads or load cases. Each body's material needs its thermal conductivity (`thermal_conductivity`, [Material properties](../topics/material-properties.md)).
- **`thermal_stress`:** a static study (supports, loads and load cases as above) whose bodies also expand by `α (T − T_ref)`: the thermal strain combined with the structural loads, in every load case. Its `temperatures` say where `T` comes from: `{"study": "Heat"}` (a thermal study of the design: its conditions solved again on this study's mesh, its materials' conductivities) or `{"uniform": 120}` (°C, every body), and `reference` (°C, the strain-free temperature, default 20). Each body's material needs its elastic values and its coefficient of thermal expansion (`thermal_expansion`); it needs no loads.

```json
{"name": "Heat", "kind": "thermal", "bodies": [{"body": "F1.b0"}],
 "materials": [{"body": "F1.b0", "material": "shop_steel"}],
 "thermal": [
   {"name": "Hot", "faces": ["F1:side3"], "type": "temperature", "temperature": 100},
   {"name": "Air", "faces": ["F1:side1"], "type": "convection", "coefficient": 25, "ambient": 20},
   {"name": "Sun", "faces": ["F1:top"], "type": "heat_flux", "flux": 800},
   {"name": "Coil", "type": "heat_generation", "power": 50000, "bodies": ["F1.b0"]},
   {"name": "Glow", "faces": ["F1:side0"], "type": "radiation", "emissivity": 0.9, "ambient": 20}]}
{"name": "Expansion", "kind": "thermal_stress", "bodies": [{"body": "F1.b0"}],
 "supports": [{"name": "Wall", "faces": ["F1:side3"], "type": "fixed"}],
 "temperatures": {"study": "Heat", "reference": 20}}
```

- **Thermal conditions** (`name`, `type`, and the entities): `temperature` (faces, edges or vertices held at `temperature`, °C); `heat_flux` (faces, `flux` W/m² into the bodies, negative out); `heat_generation` (no entities: `power` W/m³ in `bodies`, uids, every body of the study when left out); `convection` (faces, `coefficient` W/(m²·K) above 0, `ambient` °C: `h (T − T∞)` leaves each face); `radiation` (faces, `emissivity` above 0 and at most 1, `ambient` °C: `ε σ (T⁴ − T∞⁴)` in kelvins leaves each face, nonlinear, solved by Newton's method to a change below 1e-10 of the largest absolute temperature, at most 50 iterations). Faces with no condition are insulated. Names are unique in the study; temperatures above absolute zero.
- **Units:** temperatures °C, the conductivity W/(m·K), fluxes W/m², heat W (the solver works in mm and mW: 1 W/m² is 0.001 mW/mm²).
- **Check** (`simulation_check`), besides the faces, edges and vertices the conditions name: a thermal study's body without a conductivity (`body Body1: thermal conductivity not given for Steel`), a study without conditions or without a fixed temperature, convection or radiation (then its temperature is not determined); a thermal stress study's body without its elastic values or its expansion, its temperatures' study gone or of another kind (`there is no thermal study Heat to take the temperatures from`), that study's conditions on faces this study's bodies do not have (`the temperatures' study Heat: Hot: face F9:top is on none of the study's bodies`), a study without supports. `add_simulation_study` and `edit_simulation_study` refuse a `temperatures.study` that names no thermal study, thermal conditions on another kind, supports or loads on a thermal study, and a thermal stress study without `temperatures` (`uniform` or `study`, not both).
- **Commands:** `add_simulation_study` and `edit_simulation_study` take `thermal` (the conditions) and `temperatures`; `edit_simulation_study` also `kind` (changing a study to another kind drops `temperatures` unless it becomes a thermal stress study; its parts must suit the new kind).
- **Key:** a thermal or thermal stress study's results key also follows each body's conductivity and expansion, the conditions solved and the key of the thermal study its temperatures come from: changing that study puts the thermal stress study's results out of date.
- **Results** (`simulation_results`, the solve's answer): `units` adds `temperature` (°C), `heat_flux` (W/m²) and `heat` (W); `thermal` (null for a static study and a thermal stress study at one temperature) holds `min_temperature` and `max_temperature` (each `value`, `at`), `max_heat_flux` (`value` W/m², `at`), `heat` (per condition its `condition` and the `heat` W flowing into the bodies through it; a fixed temperature's is the balance at its nodes, and the heats sum to zero) and `iterations` (Newton's, 1 without radiation). A thermal study has no `cases`; a thermal stress study's cases are static results whose stresses are those of the strain less the thermal strain (the strains are the total ones). A probe (`at`) adds `temperature` and `heat_flux`.
- **Field** (`simulation_field`): `quantity` `temperature` (°C, the default of a thermal study), `heat_flux` (its size, W/m², averaged at the nodes), `heat_flux_x`, `heat_flux_y`, `heat_flux_z`; undeformed, `load_case` null. A study without temperatures refuses them in words.
- **VTK file:** a thermal study's `vtk` holds `temperature` and `heat_flux` (W/m²) at the nodes; a thermal stress study's is its load case's, as a static study's.
- **Results file:** version 3 of the results format adds the heat conduction's results after the load cases (results of the earlier versions have another key and are solved again).
