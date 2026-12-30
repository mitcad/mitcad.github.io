# `simulation_bodies_off`

Tells before a simulation study is given other bodies which of its settings would go with the bodies taken off it: their study materials, mesh sizes, plastic and drop laws, beams and shells, whole-body thermal conditions, bolts, kept bodies, aircraft parts, and cooling heats and emissivities.

A query of [Simulation: bodies taken off a study](../topics/simulation-bodies-taken-off-a-study.md). Asked as `{"query": "simulation_bodies_off", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  | `bodies` as `edit_simulation_study` takes them |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F1.b0"
  ],
  "query": "simulation_bodies_off",
  "study": "Bracket"
}
```

## Result

Answer: `settings`, the same rows for what would go; nothing changes
