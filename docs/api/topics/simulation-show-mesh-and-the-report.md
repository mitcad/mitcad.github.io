# Simulation: Show Mesh and the report

```json
{"query": "simulation_report", "study": "Bracket", "units": "inch",
 "probes": [[50, 5, 5]], "pictures": [{"title": "Von Mises stress", "src": "data:image/png;base64,..."}]}
```

- **Show Mesh** (`simulation_mesh`): the outside of the session's mesh of the study, each boundary face of an element as four flat triangles of its own valued by the element's **radius ratio** (three times the inscribed sphere's radius over the circumscribed one's: 1 for a regular tetrahedron, near 0 for a flat one), undeformed, in the form `simulation_field` answers (`points`, `values`, `triangles`, `min`, `max`; `quantity` `element_quality`, no unit), with `edges` (the element edges on the outside, corner to mid-edge node to corner, two point indices each, every edge once), `worst` (the `worst` elements of the lowest radius ratio, 10 when left out, at most 100, worst first: `body`, `radius_ratio`, `min_dihedral` and `max_dihedral`, the interior angles between its faces in degrees, and `at`, its corners' middle in mm) and `mesh` (as `simulation_results` gives it, each body's checks after meshing). `solved: false` without results in the session; `current` as `simulation_results`'.
- **Markers:** `simulation_field` also answers `min_at` and `max_at`, the places of the lowest and the highest value among its points as they are drawn (moved by the scale; null without points): the results view marks them.
- **The report** (`simulation_report`): one HTML page with its style inside (`html`) and its `title` (`Bracket: simulation report`): the analysis and the units; the set-up (each body's material with its Young's modulus, Poisson's ratio, yield strength, density, a thermal study's conductivity and expansion and the values' source, `not given` for a value the material lacks; the supports, loads and thermal conditions with their type, what they are applied to as counts — `2 faces`, `every body` for gravity, never the entities' names — and their values with units; a thermal stress study's temperatures and strain-free temperature; the bodies counted as beams and shells, with the thickness; the bolts with their preload; a nonlinear study's displacements (large or small) and plastic bodies with their law; a print strength study's print settings with where each comes from; the load cases with their factors and the one a modal, buckling or nonlinear study is of; the contacts with their friction or conductance and the contact tolerance; the mesh and solver settings with the local sizes and the mesh convergence); with results the mesh (nodes, elements, the solver's unknowns, per body its element size, volume against the body's, node distance, dihedral angles, radius ratios, slivers and faces left out), the results (per load case the largest displacement and von Mises stress with their places, the lowest safety factor and each support's reaction force and moment; a modal or buckling study's modes with their frequencies or load multipliers; a thermal study's temperatures, heat flux and heat per condition; a nonlinear study's steps), the mesh convergence history, the `probes` (points in mm: per load case the displacement's size and the von Mises stress there, or `outside the bodies`) and the `pictures` (each `title` and `src`, an image URL the caller gives: a data URL, or a name its viewer resolves) at the end. `units`: `metric` (mm, N, MPa, N·mm, mm/s², g/cm³; the default) or `inch` (in, lbf, psi, lbf·in, in/s², lb/in³); temperatures in °C and the heat results in the model's units in both; a thermal condition's flux, heat generation and coefficient in BTU, h, ft and °F in an inch report, as its panel takes them. A study without results in the session gets its set-up alone and says it has not been solved; one whose results are of another design says they are out of date.
- **`solve_simulation_study` with `report`** writes the report of the results it answers (metric) to that HTML file after the solve and answers `report`; `mitcad-cli simulate <design> <study> --report <file.html>` does it headless.

| Extends | Fields | Result |
|---|---|---|
| `solve_simulation_study` | also `report` (an HTML file) | also `report`: the file written |

| Query | Fields | Result |
|---|---|---|
| `simulation_mesh` | `study`, `worst` (how many of the worst elements, 10 when left out, at most 100) | `study`, `solved`, `current`, `quantity` (`element_quality`), `unit`, `scale` (0), `min`, `max`, `points`, `values`, `triangles`, `edges`, `worst`, `mesh` |
| `simulation_report` | `study`, `units` (`metric` or `inch`), `probes` (points, mm), `pictures` (`{title, src}`) | `study`, `solved`, `current`, `title`, `html` |

| Extends | Fields | Result |
|---|---|---|
| `simulation_field` | as before | also `min_at`, `max_at` |
