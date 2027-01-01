# `simulation_mesh_estimate`

Tells before a study is meshed about how many elements its mesh sizes, or those you ask about, give each body, how much memory the solve needs and whether that fits; for a drop test also about how long it takes, at most when its time is found automatically. simulation_results has what a solve took.

A query of [Simulation: load cases, forces and reactions](../topics/simulation-load-cases-forces-and-reactions.md). Asked as `{"query": "simulation_mesh_estimate", …}`.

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

- [Simulation: the mesher's diagnosis](../topics/simulation-the-meshers-diagnosis.md)
- [Simulation: load cases, forces and reactions](../topics/simulation-load-cases-forces-and-reactions.md)
- [Simulation: drop](../topics/simulation-drop.md)
