# `simulation_report`

Gives a simulation study's report as an HTML page: its bodies, materials, supports, loads, contacts and mesh, and its results with reactions, probes and the convergence history.

A query of [Simulation studies: Show Mesh, markers and the report](../topics/simulation-studies-show-mesh-markers-and-the-report.md). Asked as `{"query": "simulation_report", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |
| `units` |  |  |  |  | (`metric` or `inch`) |
| `probes` | value | mm |  |  | (points, mm) |
| `pictures` |  |  |  |  | (`{title, src}`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "pictures": [
    {
      "src": "data:image/png;base64,...",
      "title": "Von Mises stress"
    }
  ],
  "probes": [
    [
      50,
      5,
      5
    ]
  ],
  "query": "simulation_report",
  "study": "Bracket",
  "units": "inch"
}
```

## Result

`study`, `solved`, `current`, `title`, `html`

## In the reference

```json
{"query": "simulation_report", "study": "Bracket", "units": "inch",
 "probes": [[50, 5, 5]], "pictures": [{"title": "Von Mises stress", "src": "data:image/png;base64,..."}]}
```

- **The report** (`simulation_report`): one HTML page with its style inside (`html`) and its `title` (`Bracket: simulation report`): the analysis and the units; the set-up (each body's material with its Young's modulus, Poisson's ratio, yield strength, density, a thermal study's conductivity and expansion and the values' source, `not given` for a value the material lacks; the supports, loads and thermal conditions with their type, what they are applied to as counts — `2 faces`, `every body` for gravity, never the entities' names — and their values with units; a thermal stress study's temperatures and strain-free temperature; the bodies counted as beams and shells, with the thickness; the bolts with their preload; a nonlinear study's displacements (large or small) and plastic bodies with their law; a print strength study's print settings with where each comes from; the load cases with their factors and the one a modal, buckling or nonlinear study is of; the contacts with their friction or conductance and the contact tolerance; the mesh and solver settings with the local sizes and the mesh convergence); with results the mesh (nodes, elements, the solver's unknowns, per body its element size, volume against the body's, node distance, dihedral angles, radius ratios, slivers and faces left out), the results (per load case the largest displacement and von Mises stress with their places, the lowest safety factor and each support's reaction force and moment; a modal or buckling study's modes with their frequencies or load multipliers; a thermal study's temperatures, heat flux and heat per condition; a nonlinear study's steps), the mesh convergence history, the `probes` (points in mm: per load case the displacement's size and the von Mises stress there, or `outside the bodies`) and the `pictures` (each `title` and `src`, an image URL the caller gives: a data URL, or a name its viewer resolves) at the end. `units`: `metric` (mm, N, MPa, N·mm, mm/s², g/cm³; the default) or `inch` (in, lbf, psi, lbf·in, in/s², lb/in³); temperatures in °C and the heat results in the model's units in both; a thermal condition's flux, heat generation and coefficient in BTU, h, ft and °F in an inch report, as its panel takes them. A study without results in the session gets its set-up alone and says it has not been solved; one whose results are of another design says they are out of date.

## Also described in

- [Simulation studies: the report's chosen views and a re-solve](../topics/simulation-studies-the-reports-chosen-views-and-a-re-solve.md)
- [Simulation studies: Show Mesh, markers and the report](../topics/simulation-studies-show-mesh-markers-and-the-report.md)
- [Simulation studies: bodies where their occurrences place them](../topics/simulation-studies-bodies-where-their-occurrences-place-them.md)
- [Simulation studies: pump performance](../topics/simulation-studies-pump-performance.md)
- [Simulation studies: fatigue](../topics/simulation-studies-fatigue.md)
- [Simulation studies: experimental](../topics/simulation-studies-experimental.md)
- [Simulation studies: vibration](../topics/simulation-studies-vibration.md)
