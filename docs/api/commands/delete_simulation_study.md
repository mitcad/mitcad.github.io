# `delete_simulation_study`

Deletes a simulation study. One undo step.

A command of [Simulation studies](../topics/simulation-studies.md). Run as `{"cmd": "delete_simulation_study", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The study |

## Example

```json
{
  "cmd": "delete_simulation_study",
  "name": "Bracket"
}
```

## Result

undo step `Delete Bracket`

## Also described in

- [Simulation studies](../topics/simulation-studies.md)
