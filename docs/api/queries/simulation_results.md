# `simulation_results`

Gives a solved study's results: the mesh and its checks, the solver, each load case's largest displacement and stress, lowest safety factor and reactions, and the values at a point. Each kind of study adds its own numbers and curves.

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

```json
{
  "query": "simulation_results",
  "so_far": true,
  "study": "Pull"
}
```

## Result

`solved` (false when the session has no results of the study), `current` (whether they are of the design as it is now), `key`, `bodies`, `mesh` (`nodes`, `elements`, and `bodies`: per meshed body the checks after meshing: `body`, `nodes`, `elements`, `size` (the largest element, mm), `volume` and `body_volume` (mm³) with `volume_difference` (the mesh's over the body's, minus 1), `node_distance` (the largest distance of a boundary node from its face's surface, mm), `missing_faces` (faces left without a boundary triangle), `straightened` (curved edges kept straight, or curved part of the way, to keep their elements valid and not nearly flat), `unsnapped` (boundary nodes left short of their surface for the same reason), `quality` (`min_dihedral`, `max_dihedral` in degrees, `min_radius_ratio`, `mean_radius_ratio`, `min_scaled_jacobian`, `min_jacobian_ratio` (the curved elements' smallest Jacobian over their straight-sided shape's: 1 when all are straight, near 0 for one folded nearly flat; the mesher keeps at least 0.1), `slivers`, `radius_ratios`: the elements counted by radius ratio in tenths, 0 to 1), `coarse_curves` (rounded faces with fewer elements than the `curvature` asks for, the smallest element being too large for them), `notes` (the mesher's stages that stopped early); and `warnings`: what the mesh makes less sure in the results, in words: elements too large for how a thermal stress study's temperature curves through them, a volume more than 1 % off, faces left out, a mesh that ran out of elements, too few elements on small rounded faces, a nearly flat element at a body's largest stress, which may then read too high, and in a modal or buckling study elements more than 8 times as long as a body's walls are thick, which make its frequencies or multipliers read too high; and, only when there is such an element, `flat_at_peak`: per load case and body its most stressed node's place `at` (mm), `body`, `load_case` and its `jacobian_ratio`), `solver` (`method`, `dofs`, `memory` in bytes, `device`: what the solves ran on), `units`, `cases` (each `name`, `max_displacement` and `max_von_mises` with their `value` and the node's place `at`, `min_safety_factor` (yield strength over von Mises, bodies with a yield strength only), `reactions` per support (`force`, `moment` about the origin), `iterations`), `probe` (with `at`: the `body` and per case the `displacement`, `von_mises`, `principal`, `stress` and `strain` there, as the colors show them, or `outside`; both lists are xx, yy, zz, xy, yz, zx, and a shear strain in it is the tensor's component, half of the engineering shear strain `simulation_field` gives: G is the shear stress over twice it)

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
