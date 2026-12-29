# `mesh_simulation_study`

Meshes a simulation study's bodies without solving it, so that the mesh can be looked at first (simulation_mesh); solve_simulation_study then uses this mesh as long as the bodies, their places and the study's mesh sizes stay as they are. The study needs no supports or loads for it. Ask simulation_mesh_estimate first how many elements the sizes give. The design is not changed.

A command of [Simulation studies: load cases, forces by geometry, reactions and the mesh before the solve](../topics/simulation-studies-load-cases-forces-by-geometry-reactions-and-the-mesh-before-the-solve.md). Run as `{"cmd": "mesh_simulation_study", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The study |

## Example

```json
{
  "cmd": "mesh_simulation_study",
  "name": "Bracket"
}
```

## Result

study, nodes, elements, bodies (each body's checks), idealized (the beams and shells, which only the solve divides), from_cache (the mesh was there already).

`study`, `nodes`, `elements`, `bodies` (each body's checks), `idealised`, `from_cache`

## Refusals and errors

- A study without a mesh (a propeller's, a pump's, an airflow's, an aircraft's) is refused.

## In the reference

- **Generate Mesh:** `mesh_simulation_study` meshes the study's bodies without solving. It needs no support and no load. The mesh is the session's, and `solve_simulation_study` uses it body by body as long as the body's shape, its place and the study's mesh sizes on it stay as they are; a load, a support or a material changes no mesh, except a load's `area`, which the mesh is finer on. A study without a mesh (a propeller's, a pump's, an airflow's, an aircraft's) is refused. Beams and shells are divided by the solve and are listed in `idealised`.

```json
{"cmd": "edit_simulation_study", "name": "Bracket",
 "loads": [{"name": "Push", "faces": ["F1:side2"], "type": "force", "force": [250, 0, 0],
            "direction": {"type": "normal"}}],
 "load_cases": [{"name": "Working", "loads": [["Push", 1]]},
                {"name": "Limit", "loads": [["Push", 1.5]]}]}
{"query": "simulation_mesh_estimate", "study": "Bracket", "mesh": {"max_size": 2}}
{"cmd": "mesh_simulation_study", "name": "Bracket"}
```

## Also described in

- [Simulation studies: load cases, forces by geometry, reactions and the mesh before the solve](../topics/simulation-studies-load-cases-forces-by-geometry-reactions-and-the-mesh-before-the-solve.md)
- [Simulation studies: whose results they are](../topics/simulation-studies-whose-results-they-are.md)
