# `simulation_results`

Gives a solved study's results: the mesh and its checks, the solver, and each load case's largest displacement and stress, lowest safety factor and reactions; also the values at a point. Flow, propeller, pump and aircraft studies give their own numbers, a thermal one over time its probes' curves.

A query of [Simulation studies](../topics/simulation-studies.md). Asked as `{"query": "simulation_results", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |
| `load_case` |  |  |  |  | (one; all when left out) |
| `at` | value | mm |  |  | (a point to probe, mm) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "cache": "results/simulation",
  "query": "simulation_results",
  "study": "Bracket"
}
```

```json
{
  "query": "simulation_results",
  "study": "Cooling",
  "time": 600
}
```

## Result

`solved` (false when the session has no results of the study), `current` (whether they are of the design as it is now), `key`, `bodies`, `mesh` (`nodes`, `elements`, and `bodies`: per meshed body the checks after meshing: `body`, `nodes`, `elements`, `size` (the largest element, mm), `volume` and `body_volume` (mm³) with `volume_difference` (the mesh's over the body's, minus 1), `node_distance` (the largest distance of a boundary node from its face's surface, mm), `missing_faces` (faces left without a boundary triangle), `straightened` (curved edges kept straight to keep their elements valid), `unsnapped` (boundary nodes left short of their surface for the same reason), `quality` (`min_dihedral`, `max_dihedral` in degrees, `min_radius_ratio`, `mean_radius_ratio`, `min_scaled_jacobian`, `slivers`, `radius_ratios`: the elements counted by radius ratio in tenths, 0 to 1), `coarse_curves` (rounded faces with fewer elements than the `curvature` asks for, the smallest element being too large for them), `notes` (the mesher's stages that stopped early); and `warnings`: what the mesh makes less sure in the results, in words: elements too large for how a thermal stress study's temperature curves through them, a volume more than 1 % off, faces left out, a mesh that ran out of elements, too few elements on small rounded faces), `solver` (`method`, `dofs`, `memory` in bytes, `device`: what the solves ran on), `units`, `cases` (each `name`, `max_displacement` and `max_von_mises` with their `value` and the node's place `at`, `min_safety_factor` (yield strength over von Mises, bodies with a yield strength only), `reactions` per support (`force`, `moment` about the origin), `iterations`), `probe` (with `at`: the `body` and per case the `displacement`, `von_mises`, `principal`, `stress` and `strain` of the element's own field there, or `outside`)

## Also described in

- [Simulation studies: the solving device](../topics/simulation-studies-the-solving-device.md)
- [Simulation studies: copies, contours, iso-surfaces, views side by side and coordinate systems](../topics/simulation-studies-copies-contours-iso-surfaces-views-side-by-side-and-coordinate-systems.md)
- [Simulation studies: the report's chosen views and a re-solve](../topics/simulation-studies-the-reports-chosen-views-and-a-re-solve.md)
- [Modal and buckling studies](../topics/modal-and-buckling-studies.md)
- [Simulation studies: mesh convergence and the mortar tie](../topics/simulation-studies-mesh-convergence-and-the-mortar-tie.md)
- [Nonlinear simulation studies](../topics/nonlinear-simulation-studies.md)
- [Simulation studies: contacts that open and slide, bolt preload](../topics/simulation-studies-contacts-that-open-and-slide-bolt-preload.md)
- [Simulation studies: plasticity from the material, tensile strength, plastic bodies](../topics/simulation-studies-plasticity-from-the-material-tensile-strength-plastic-bodies.md)
- [Simulation studies: Show Mesh, markers and the report](../topics/simulation-studies-show-mesh-markers-and-the-report.md)
- [Topology studies](../topics/topology-studies.md)
- [Simulation studies: beams, shells and mixed models](../topics/simulation-studies-beams-shells-and-mixed-models.md)
- [Simulation studies: bodies where their occurrences place them](../topics/simulation-studies-bodies-where-their-occurrences-place-them.md)
- [Simulation studies: BUILD joints, sheet metal shells and member diagrams](../topics/simulation-studies-build-joints-sheet-metal-shells-and-member-diagrams.md)
- [Simulation studies](../topics/simulation-studies.md)
- [Thermal simulation studies](../topics/thermal-simulation-studies.md)
- [Simulation studies: results read from the results folder](../topics/simulation-studies-results-read-from-the-results-folder.md)
- [Simulation studies: print strength](../topics/simulation-studies-print-strength.md)
- [Simulation studies: an optimized infill](../topics/simulation-studies-an-optimized-infill.md)
- [Simulation studies: propeller performance](../topics/simulation-studies-propeller-performance.md)
- [Simulation studies: airflow](../topics/simulation-studies-airflow.md)
