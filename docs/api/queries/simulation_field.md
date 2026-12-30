# `simulation_field`

Gives the outside of a solved study's mesh colored by a result (a stress, a temperature, the flow's speed or pressure), with the lowest and highest values, the probes labeled and, when asked, a section; a study solved over time at a chosen time.

A query of [Simulation studies](../topics/simulation-studies.md). Asked as `{"query": "simulation_field", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |
| `load_case` |  |  |  |  | (the first when left out) |
| `quantity` |  |  |  | no | (`displacement` by default, `displacement_x`, `displacement_y`, `displacement_z`, `von_mises`, `max_principal`, `min_principal`, `tresca`) |
| `scale` |  |  |  |  | (the deformed shape's displacement scale; 0: undeformed; left out: the largest displacement a twentieth of the mesh's size) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "quantity": "time_to_reach",
  "query": "simulation_field",
  "reach": 60,
  "study": "Cooling"
}
```

```json
{
  "glyphs": true,
  "grid": 10,
  "mesh_edges": true,
  "quantity": "von_mises",
  "query": "simulation_field",
  "study": "Bracket"
}
```

```json
{
  "quantity": "von_mises",
  "query": "simulation_field",
  "so_far": true,
  "study": "Pull"
}
```

## Result

`solved`, `current`, `load_case`, `quantity`, `unit` (`mm` or `MPa`), `scale`, `min`, `max`, and the outside of the mesh as `points` (x, y, z after each other), `values` (one per point, stresses averaged at the nodes) and `triangles` (three point indices each, counter-clockwise from outside): the results view's colour contours

## Also described in

- [Simulation: copies, contours and views side by side](../topics/simulation-copies-contours-and-views-side-by-side.md)
- [Modal and buckling studies](../topics/modal-and-buckling-studies.md)
- [Nonlinear simulation studies](../topics/nonlinear-simulation-studies.md)
- [Simulation: sliding contacts, bolt preload](../topics/simulation-sliding-contacts-bolt-preload.md)
- [Simulation: Show Mesh and the report](../topics/simulation-show-mesh-and-the-report.md)
- [Topology studies](../topics/topology-studies.md)
- [Simulation: beams, shells and mixed models](../topics/simulation-beams-shells-and-mixed-models.md)
- [Simulation: bodies in their occurrences](../topics/simulation-bodies-in-their-occurrences.md)
- [Simulation: glyphs, probes, sections and mesh sizes](../topics/simulation-glyphs-probes-sections-and-mesh-sizes.md)
- [Simulation: BUILD joints, shells and members](../topics/simulation-build-joints-shells-and-members.md)
- [Thermal simulation studies](../topics/thermal-simulation-studies.md)
- [Simulation: print strength](../topics/simulation-print-strength.md)
- [Simulation: an optimized infill](../topics/simulation-an-optimized-infill.md)
- [Simulation: propeller performance](../topics/simulation-propeller-performance.md)
- [Simulation: airflow](../topics/simulation-airflow.md)
- [Simulation: pump performance](../topics/simulation-pump-performance.md)
- [Simulation: aerodynamics of an aircraft](../topics/simulation-aerodynamics-of-an-aircraft.md)
- [Thermal studies over time](../topics/thermal-studies-over-time.md)
- [Simulation: fatigue](../topics/simulation-fatigue.md)
- [Simulation: strengths and warnings](../topics/simulation-strengths-and-warnings.md)
