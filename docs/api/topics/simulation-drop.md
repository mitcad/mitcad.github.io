# Simulation: drop

A study of the kind `drop`, **Drop Test** in the app and named `DropTest1` when no name is given, lets its bodies fall on a hard floor, or strikes them with a hard ball, and solves what happens in time with their inertia. `add_simulation_study` and `edit_simulation_study` take its settings as `drop`; the whole object replaces the study's:

```json
{"cmd": "add_simulation_study", "kind": "drop", "bodies": ["Case"],
 "materials": [{"body": "Case", "material": "abs"}], "mesh": {"max_size": 3},
 "drop": {"height": 1000, "first": {"vertices": ["V{F1:side0|F1:side3|F1:top}"]}}}
```

| Field |  |
|---|---|
| `height` or `speed` | what is fallen, in mm, or the speed at the impact, in m/s (at most 1000): the bodies', or the ball's. One of them is needed |
| `direction` or `first` | the way down as a vector, or the one face, edge or corner that hits first (`{"faces": […]}`, `{"edges": […]}`, `{"vertices": […]}`): the bodies fall square onto a face, and with their center of mass above an edge or a corner. Without either the way down is −Z. What cannot hit first, because another part of the bodies is lower then, is refused by the solve |
| `friction` | the coefficient on the floor and between bodies without a contact of their own; 0.3 |
| `ball` | `{"mass": kg, "diameter": mm, "at": {"faces": […]}, "point": [x, y, z], "direction": [x, y, z]}`: a hard ball flies into the bodies, which rest. `mass` is needed, and `at` (a face, an edge or a corner, hit in its middle) or `point`; with a face, `point` chooses the place on it. Without `diameter` it is a steel ball's, without `direction` it flies square into the surface. A struck study may have supports, and has a floor only when `direction` or `first` is given |
| `time` | the time solved, in s; without it, it is found from the size, the speed and the materials, and the solve ends when the impact is over |
| `mass_scaling` | a time step in s: elements that need a shorter one are made heavier. Without it no mass is added |
| `frames` | the moments kept, 1 to 400; 40 |
| `bodies` | what a body does past its elastic limit where that is not its material's own: `{"body": uid}` with `elastic: true`, or `tangent_modulus` (MPa, and `yield_strength` when not the material's), or `curve` (`[[strain, MPa], …]`); `breaking_strain` or `never_breaks: true`; `rate: {"coefficient": C, "reference": 1/s}`, by which the yield stress grows with the speed of straining (`1 + C ln(rate / reference)`) |

**Materials.** Every body needs its density. A body yields along its material's `stress_strain_curve` and breaks at its `elongation`; a material without a curve is calculated as elastic, one without an elongation as never breaking, and the effect of the speed of straining is left out unless `rate` gives it. `simulation_check` says each of these in its `notes`, and `simulation_studies` has them as `drop_bodies` (`name`, `law`: `elastic`, `bilinear` or `curve`, `from_material`, `breaking_strain`, `breaking_from_material`, `rate`, and `problem` when the law cannot be used).

**Contacts** are those of a static study: bonded, or touching with friction. Bodies without one touch each other with the study's `friction`. Loads and load cases are not used, beams, shells and bolts refused; a falling study with a support is a problem of the check, since a held body does not fall.

**How long it takes** is told before the solve: `simulation_mesh_estimate` has `solve`: `end` (s), `automatic`, `step` (s), `steps`, `linear_elements`, `seconds` and `in_words` ("12 min"); null for other studies. The step follows from the sizes the mesh is expected to have, its finer places included, and from `mass_scaling`; `steps` and `seconds` are for all of `end`. Without `time` `automatic` is true: the solve ends sooner when the impact is over, so they are a cautious upper estimate, and `in_words` says "up to about 12 min, if the whole planned time is solved". The clock is an estimate and no limit. It is a forecast from the study's settings and stays the same after a solve; what the solve took is in its results.

**The results** (`solve_simulation_study`, `simulation_results`) have `"analysis": "drop"` and `drop`:

- `end`, `planned` (the time that would have been solved; the solve ends earlier when the impact is over), `automatic`, `touched` (the first moment of contact, null for none), `touching_at_end`, `steps`, `shortest_step`, `seconds` and `estimated_seconds`;
- `highest_stress`: the highest von Mises stress of the whole time with `value`, `at`, `body` and `time`: at each place that of the most stressed element around it. A chosen moment shows the mean of those elements, which is lower;
- `bodies`: for each `name`, `mass` (kg), `highest_stress`, `yield_strength`, `tensile_strength`, `passes_yield_strength`, `passes_tensile_strength`, `plastic_strain`, `yielded_by` (the first moment kept at which it has yielded, null for one that has not), `permanent_displacement`, `deceleration` (g, of its center of mass), `broken_elements`, and how it was calculated (`elastic`, `breaks`, `follows_strain_rate`);
- `largest_displacement`: the largest of the moments kept, `value` (mm) and `time`, null when nothing moves;
- `floor_force`, `ball_force` (N): the highest with its `time`, null for none;
- `curves`: `times` with `floor_force`, `ball_force`, `support_force`, `decelerations` (by body) and `energies`;
- `energies` at the end (J): `motion`, `elastic`, `plastic`, `wave_damping`, `floor`, `friction`, `contact`, `gravity` and `missing`. `energy_error` is the largest share that was missing at any time: the solve's check of itself;
- `mass` and `added_mass` (kg); `times`, the moments kept.

`warnings` says in sentences what yields, breaks or passes its tensile strength, that a body calculated as elastic passed its yield strength, that nothing was touched or that the time was too short, more than 5 % of missing energy, and the mass that mass scaling added.

The load cases are `Highest stress` (each place's own highest over the time) and `End`. `simulation_field` and `simulation_results` take `time` (s) for the nearest kept moment; the field then has `time` and `end`, its deformation drawn at its true size, and the elements broken by then are gone from the surface. The quantity `permanent_displacement` is the shape the bodies are left with. A probe (`at`) has `over_time`: `displacement`, `von_mises` and `plastic_strain` at each moment kept. `solve_simulation_study` writes the moment `time` to its `vtk` file. The report has the fall, the bodies, the energies and the forces over time.

**What the two queries give by the kind of study.** `simulation_results` gives the load cases' numbers of a static study; flow, propeller, wind turbine, pump, aircraft and vibration studies give their own numbers instead, a thermal study over time its probes' curves, and a drop study its forces, decelerations and energies over time. `simulation_field` colors the bodies by a result; for an airflow study by the pressure or the air's speed, also in a plane, for a thermal study over time at a chosen time or by when a temperature is reached, for a vibration study at a frequency and a phase, and for a drop study at a chosen time or by the shape it leaves.

Sections and iso-surfaces still show broken elements. The method, its limits and its measured cases: core/fea, "Impact".
