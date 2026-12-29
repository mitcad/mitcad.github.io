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

- [Simulation studies: copies, contours, iso-surfaces, views side by side and coordinate systems](../topics/simulation-studies-copies-contours-iso-surfaces-views-side-by-side-and-coordinate-systems.md)
- [Modal and buckling studies](../topics/modal-and-buckling-studies.md)
- [Nonlinear simulation studies](../topics/nonlinear-simulation-studies.md)
- [Simulation studies: contacts that open and slide, bolt preload](../topics/simulation-studies-contacts-that-open-and-slide-bolt-preload.md)
- [Simulation studies: Show Mesh, markers and the report](../topics/simulation-studies-show-mesh-markers-and-the-report.md)
- [Topology studies](../topics/topology-studies.md)
- [Simulation studies: beams, shells and mixed models](../topics/simulation-studies-beams-shells-and-mixed-models.md)
- [Simulation studies: bodies where their occurrences place them](../topics/simulation-studies-bodies-where-their-occurrences-place-them.md)
- [Simulation studies: glyphs, probes, sections, whole-body mesh sizes and the mesher's reference](../topics/simulation-studies-glyphs-probes-sections-whole-body-mesh-sizes-and-the-meshers-reference.md)
- [Simulation studies: BUILD joints, sheet metal shells and member diagrams](../topics/simulation-studies-build-joints-sheet-metal-shells-and-member-diagrams.md)
- [Thermal simulation studies](../topics/thermal-simulation-studies.md)
- [Simulation studies: print strength](../topics/simulation-studies-print-strength.md)
- [Simulation studies: an optimized infill](../topics/simulation-studies-an-optimized-infill.md)
- [Simulation studies: propeller performance](../topics/simulation-studies-propeller-performance.md)
- [Simulation studies: airflow](../topics/simulation-studies-airflow.md)
- [Simulation studies: pump performance](../topics/simulation-studies-pump-performance.md)
- [Simulation studies: aerodynamics of an aircraft](../topics/simulation-studies-aerodynamics-of-an-aircraft.md)
- [Thermal studies over time](../topics/thermal-studies-over-time.md)
- [Simulation studies: fatigue](../topics/simulation-studies-fatigue.md)
- [Simulation studies: strengths, warnings and values inside the bodies](../topics/simulation-studies-strengths-warnings-and-values-inside-the-bodies.md)
