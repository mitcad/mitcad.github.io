# `solve_simulation_study`

Solves a simulation study once its check finds nothing (simulation_check): each body meshed by the analysis mesher (quadratic tetrahedra; a body that cannot be meshed is named with the reason), then solved by MitCad's solver for every load case.

A command of [Simulation studies](../topics/simulation-studies.md). Run as `{"cmd": "solve_simulation_study", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The study |
| `cache` | string |  |  | no | A results folder: current results are taken from it and new ones written to it (writes files) |
| `gpu` | boolean |  | `true` | no | Whether the solver may run on the GPU (a large model or an airflow, a GPU that computes); false: the CPU only |
| `load_case` | string |  |  | no | The VTK file's load case; the first when left out |
| `report` | string |  |  | no | An HTML file to write the study's report to: its set-up, mesh and results in millimeters, newtons and megapascals (writes a file) |
| `time` | number |  |  | no | The VTK file's time (s) in a thermal study over time (the last one solved when left out) or in a drop study (the highest stress of the whole time when left out) |
| `vtk` | string |  |  | no | A .vtu file to write a load case's results to (writes a file); an airflow or cooling study's .vtm file, its boxes of cells and its surface beside it |

## Example

```json
{
  "cmd": "solve_simulation_study",
  "name": "Bracket"
}
```

## Result

study, from_cache, file, vtk, report, and the results in brief as simulation_results gives them (the mesh with each body's checks, the solver, per load case the largest displacement and von Mises stress, the lowest safety factor and the reactions). An airflow study is not meshed: the air around its bodies is solved in cells until the drag settles, minutes on a GPU, and its result has the airflow part. Nor is a cooling study: its air is solved in cells until the temperatures settle, minutes to hours, and its result has the cooling part.

`study`, `from_cache`, `file` (the results file written), `vtk`, and the results in brief as `simulation_results` gives them; refused in words while the check finds problems

## Refusals and errors

- `study`, `from_cache`, `file` (the results file written), `vtk`, and the results in brief as `simulation_results` gives them; refused in words while the check finds problems

## Also described in

- [Modal and buckling studies](../topics/modal-and-buckling-studies.md)
- [Simulation studies: mesh convergence and the mortar tie](../topics/simulation-studies-mesh-convergence-and-the-mortar-tie.md)
- [Nonlinear simulation studies](../topics/nonlinear-simulation-studies.md)
- [Simulation studies: contacts that open and slide, bolt preload](../topics/simulation-studies-contacts-that-open-and-slide-bolt-preload.md)
- [Simulation studies: plasticity from the material, tensile strength, plastic bodies](../topics/simulation-studies-plasticity-from-the-material-tensile-strength-plastic-bodies.md)
- [Simulation studies: Show Mesh, markers and the report](../topics/simulation-studies-show-mesh-markers-and-the-report.md)
- [Simulation studies: beams, shells and mixed models](../topics/simulation-studies-beams-shells-and-mixed-models.md)
- [Simulation studies: the GPU](../topics/simulation-studies-the-gpu.md)
- [Simulation studies: BUILD joints, sheet metal shells and member diagrams](../topics/simulation-studies-build-joints-sheet-metal-shells-and-member-diagrams.md)
- [Simulation studies: results read from the results folder](../topics/simulation-studies-results-read-from-the-results-folder.md)
- [Simulation studies: an optimized infill](../topics/simulation-studies-an-optimized-infill.md)
- [Simulation studies: propeller performance](../topics/simulation-studies-propeller-performance.md)
- [Simulation studies: airflow](../topics/simulation-studies-airflow.md)
- [Simulation studies: pump performance](../topics/simulation-studies-pump-performance.md)
- [Simulation studies: aerodynamics of an aircraft](../topics/simulation-studies-aerodynamics-of-an-aircraft.md)
- [Simulation studies: load cases, forces by geometry, reactions and the mesh before the solve](../topics/simulation-studies-load-cases-forces-by-geometry-reactions-and-the-mesh-before-the-solve.md)
- [Thermal studies over time](../topics/thermal-studies-over-time.md)
- [Simulation studies: fatigue](../topics/simulation-studies-fatigue.md)
- [Simulation studies: experimental](../topics/simulation-studies-experimental.md)
- [Simulation studies: wood](../topics/simulation-studies-wood.md)
