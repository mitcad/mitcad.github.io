# `simulation_impeller`

Gives the impeller MitCad reads off a pump study's bodies, before any solve: its blade count, axis and direction of rotation, whether it has a shroud, the blades' diameter, width, angle and thickness at both ends, the suction opening and the wear ring's diameter, with what to check in words.

A query of [Simulation studies: pump performance](../topics/simulation-studies-pump-performance.md). Asked as `{"query": "simulation_impeller", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "simulation_impeller",
  "study": "Pump1"
}
```

## Refusals and errors

- Another kind refuses it ("only a pump study takes a pump's operating point").
- The `simulation_impeller` query gives the impeller as it is read off the bodies, before any solve; it is refused in words when none is found (no blades, blades that differ or are unevenly spaced, splitter blades, blades bent forward):
- A pump study has no load cases, no VTK file, no `simulation_field` and nothing to probe; each is refused in words.

## In the reference

A study of `kind` `pump` estimates what a modelled centrifugal pump impeller does in a casing: its best flow, the head, shaft power and efficiency there, the suction head it needs, and the curves of all of them over the flow. It reads the impeller off the study's bodies and calculates along the mean streamline; it has no mesh, and its bodies need no materials, supports or loads. A solve takes well under a second.

```json
{"cmd": "add_simulation_study", "kind": "pump", "bodies": ["Impeller"],
 "pump": {"rotation_speed": 2950, "liquid": {"type": "water", "temperature": 20},
          "ring_gap": 0.25, "roughness": 0.05, "throat_area": 642}}
```

| Field of `pump` | What it holds |
|---|---|
| `rotation_speed` | rpm, up to 100 000; left out or 0, Check says that it is not set |
| `liquid` | `{"type": "water", "temperature": 20}` (°C, 0 to 100; the default) or `{"type": "other", "density": 0.877, "viscosity": 45}` (g/cm³ and mm²/s, at most 255 mm²/s) |
| `ring_gap` | the gap of the wear ring at the suction opening, mm (0.25) |
| `roughness` | the equivalent sand roughness of the walls, mm (0.05, a smooth wall; a painted casting about 0.1, raw cast iron 0.25) |
| `throat_area` | the smallest section of the casing's volute, mm²: the best flow is the most efficient one in that casing; left out, a casing that suits the impeller is assumed |
| `axis` | `{"origin", "direction"}` in the design's coordinates, mm; left out, the axis is found from the bodies' round faces and their volume |

In `edit_simulation_study` the whole object replaces the study's. Another kind refuses it ("only a pump study takes a pump's operating point").

The `simulation_impeller` query gives the impeller as it is read off the bodies, before any solve; it is refused in words when none is found (no blades, blades that differ or are unevenly spaced, splitter blades, blades bent forward):

```json
{"query": "simulation_impeller", "study": "Pump1"}
→ {"study": "Pump1",
   "impeller": {"axis": {"origin": [0, 0, 0], "direction": [0, 0, 1]}, "suction": [0, 0, 1],
     "blades": 5, "rotation": "clockwise", "shroud": "closed",
     "inlet": {"diameter": 62, "width": 16, "angle": 25, "thickness": 5},
     "outlet": {"diameter": 213, "width": 7.5, "angle": 30, "thickness": 5},
     "inlet_edge": [62, 62], "blade_length": 159, "eye_diameter": 63, "hub_diameter": 0,
     "ring_diameter": 75, "notes": []},
   "units": {"length": "mm", "angle": "°"}}
```

`suction` points out of the suction opening; `rotation` is seen from there (null when the blades stand too straight to tell it); `shroud` is `closed` or `open`; blade angles are measured from the circumference; `inlet_edge` is the least and the largest diameter of the blades' inlet edge; `notes` tell in words what to check, such as a wear ring that was not found.

`solve_simulation_study` and `simulation_results` give `analysis` `pump` with:

- `best`: `flow` with its range `flow_low` to `flow_high` (m³/h), `head` (m), `pressure_rise` (bar), `shaft_power` (W), `efficiency` (%), `torque` (N·m) and `specific_speed` (rpm, m³/s and m);
- `npsh`: `low` and `high`, the suction head at which the head has dropped by 3 % (m);
- `losses` at the best point: `blade_head`, the head the blades give, and what it loses in `impeller_friction`, `incidence`, `mixing`, `volute` and `nozzle` (m); `leakage` through the wear ring (m³/h) and `disk_friction` with the seals and bearings (W);
- `inlet` and `outlet`: the liquid at a blade's ends, for arrows in the view: the point `at` (mm), `blade_speed` and `blade_angle`, and the liquid's speed (m/s), angle and vector relative to the blade (`relative_speed`, `relative_angle`, `relative`) and seen from the casing (`absolute_speed`, `absolute_angle`, `absolute`); vectors in the design's axes; and the `slip_factor`;
- `casing`: `from` `assumed` or `given`, and its `throat_area` (mm²);
- `curve`: 31 rows of `flow`, `head`, `shaft_power`, `efficiency`, `npsh_low` and `npsh_high` from half to 1.25 times the best flow;
- `impeller`, `rotation_speed`, `density` and `viscosity` as they were used, `units`, `warnings` (what makes these numbers less sure: an assumed casing, no shroud, a thick liquid, an efficiency that still grows at the curve's end) and `limits`, the method's own, in words.

`simulation_studies` gives a solved study's `pump_results` (`flow`, `head`, `shaft_power`, `efficiency`, `current`). `simulation_report` holds the settings, the best point, the impeller, the losses, the curves and the limits. A pump study has no load cases, no VTK file, no `simulation_field` and nothing to probe; each is refused in words. The results folder keeps its results as `<key>.pump.json`; the key follows the `pump` object and the bodies' shapes and places, not the study's name or materials.
