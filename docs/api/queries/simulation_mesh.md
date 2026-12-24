# `simulation_mesh`

Gives the outside of a solved study's mesh colored by the quality of its elements, with the element edges and the worst elements, for showing the mesh on the bodies.

A query of [Simulation studies: Show Mesh, markers and the report](../topics/simulation-studies-show-mesh-markers-and-the-report.md). Asked as `{"query": "simulation_mesh", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |
| `worst` |  |  |  |  | (how many of the worst elements, 10 when left out, at most 100) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "simulation_mesh",
  "study": "Bracket",
  "worst": 10
}
```

## Result

`study`, `solved`, `current`, `quantity` (`element_quality`), `unit`, `scale` (0), `min`, `max`, `points`, `values`, `triangles`, `edges`, `worst`, `mesh`

## In the reference

- **Show Mesh** (`simulation_mesh`): the outside of the session's mesh of the study, each boundary face of an element as four flat triangles of its own valued by the element's **radius ratio** (three times the inscribed sphere's radius over the circumscribed one's: 1 for a regular tetrahedron, near 0 for a flat one), undeformed, in the form `simulation_field` answers (`points`, `values`, `triangles`, `min`, `max`; `quantity` `element_quality`, no unit), with `edges` (the element edges on the outside, corner to mid-edge node to corner, two point indices each, every edge once), `worst` (the `worst` elements of the lowest radius ratio, 10 when left out, at most 100, worst first: `body`, `radius_ratio`, `min_dihedral` and `max_dihedral`, the interior angles between its faces in degrees, and `at`, its corners' middle in mm) and `mesh` (as `simulation_results` gives it, each body's checks after meshing). `solved: false` without results in the session; `current` as `simulation_results`'.

## Also described in

- [Simulation studies: the solving device](../topics/simulation-studies-the-solving-device.md)
- [Simulation studies: copies, contours, iso-surfaces, views side by side and coordinate systems](../topics/simulation-studies-copies-contours-iso-surfaces-views-side-by-side-and-coordinate-systems.md)
- [Simulation studies: the report's chosen views and a re-solve](../topics/simulation-studies-the-reports-chosen-views-and-a-re-solve.md)
- [Simulation studies: Show Mesh, markers and the report](../topics/simulation-studies-show-mesh-markers-and-the-report.md)
- [Simulation studies: bodies where their occurrences place them](../topics/simulation-studies-bodies-where-their-occurrences-place-them.md)
- [Simulation studies: load cases, forces by geometry, reactions and the mesh before the solve](../topics/simulation-studies-load-cases-forces-by-geometry-reactions-and-the-mesh-before-the-solve.md)
- [Simulation studies: fatigue](../topics/simulation-studies-fatigue.md)
