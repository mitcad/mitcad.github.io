# `simulation_mesh_body`

Meshes one body with the analysis mesher and gives the mesh's checks: nodes and elements, its volume against the body's, how far boundary nodes lie from their faces, faces lost, and the elements' quality (dihedral angles, radius ratios and their distribution). Nothing changes.

A query of [Simulation: reference meshes and meshing time](../topics/simulation-reference-meshes-and-meshing-time.md). Asked as `{"query": "simulation_mesh_body", …}`.

## Fields

also `reference_mesh` (a file path; with it `split_elements`, a number) or `reference_results` (the stored results)

## Example

```json
{
  "body": "Body1",
  "mesh": {
    "max_size": 5
  },
  "query": "simulation_mesh_body"
}
```

## Result

also `seconds`; `reference_results`

## Refusals and errors

- Refused in words: a mesh file that cannot be read, no `max_size` with `reference_mesh`, a tet that is flat or names no node, a body lying flat on no side of its box, a mesh with too many elements to split, one whose largest displacement the splits do not settle within the 1 %, stored results without the study's `bed`.

## In the reference

The tools of the solver's and the mesher's checks:

- **The finite element results on the reference meshes** (criterion 2): `simulation_mesh_body` takes `reference_mesh` (the path of a stored reference mesh, `<name>.mesh.json`: `nodes` in mm and `tets`, each four corners and optionally six mid-edge nodes, 0-based) and answers `reference_results`: the agreed study solved on that mesh with MitCad's solver, its elements split into eight once or twice first (into at most `split_elements`, 250 000 when not given) so that its own error stays out of the values, beside `body` alone, as the body itself is not meshed then (`study`: the held side's `axis`, `side`, `at`, `bed` in N/mm³ and the `gravity`; `max_size`, `bounds`, `nodes` and `elements` of the mesh as it came, `splits`, `moved`: the share the last split changed the largest displacement by, `max_displacement` in mm and `points`, each `at`, `displacement` in mm and `von_mises` in MPa), for the tool to store as `<name>.results.json`. Given `reference_results` (those stored results) instead, it solves the same study on its own mesh of the body and answers `reference_results` with `failures` (each value off by more than its tolerance, in words; none: within them), `max_displacement` and `points` as solved here. The agreed study names no faces: a steel body held on an elastic bed where it lies flat on its bounding box's lowest side along X, Y or Z, under gravity along the next axis, its displacements measured from the held side's own motion; the points lie inside the body, an element size from its surface and away from the held side. Held to: the displacements within 1 % of the reference's largest, the von Mises stresses within 3 % of the reference's at the point (a tenth of the points' largest at least). Refused in words: a mesh file that cannot be read, no `max_size` with `reference_mesh`, a tet that is flat or names no node, a body lying flat on no side of its box, a mesh with too many elements to split, one whose largest displacement the splits do not settle within the 1 %, stored results without the study's `bed`. A body whose box is more than an element size from the reference's is a failure ("not the same body or not in the same place").

## Also described in

- [Simulation: reference meshes and meshing time](../topics/simulation-reference-meshes-and-meshing-time.md)
- [Simulation: glyphs, probes, sections and mesh sizes](../topics/simulation-glyphs-probes-sections-and-mesh-sizes.md)
- [Simulation: the mesher's diagnosis](../topics/simulation-the-meshers-diagnosis.md)
- [Simulation: the mesher's notes of a mesh](../topics/simulation-the-meshers-notes-of-a-mesh.md)
