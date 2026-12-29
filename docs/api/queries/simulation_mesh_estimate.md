# `simulation_mesh_estimate`

Tells before a study is meshed about how many elements its mesh sizes, or the sizes you ask about, give each body, how much memory the solve needs and whether that fits; for a drop test also how long the solve takes.

A query of [Simulation studies: load cases, forces by geometry, reactions and the mesh before the solve](../topics/simulation-studies-load-cases-forces-by-geometry-reactions-and-the-mesh-before-the-solve.md). Asked as `{"query": "simulation_mesh_estimate", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |
| `mesh` |  |  |  |  | (mesh settings in place of the study's) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "mesh": {
    "max_size": 2
  },
  "query": "simulation_mesh_estimate",
  "study": "Bracket"
}
```

## Result

`study`, `elements`, `at_least`, `nodes`, `bodies` (`name`, `elements`, `at_least`, `refused`), `idealised`, `memory` (`needed`, `limit`, bytes), `fits`

## Refusals and errors

- `study`, `elements`, `at_least`, `nodes`, `bodies` (`name`, `elements`, `at_least`, `refused`), `idealised`, `memory` (`needed`, `limit`, bytes), `fits`

## In the reference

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

- [Simulation studies: the analysis mesher's diagnosis](../topics/simulation-studies-the-analysis-meshers-diagnosis.md)
- [Simulation studies: load cases, forces by geometry, reactions and the mesh before the solve](../topics/simulation-studies-load-cases-forces-by-geometry-reactions-and-the-mesh-before-the-solve.md)
- [Simulation studies: drop](../topics/simulation-studies-drop.md)
