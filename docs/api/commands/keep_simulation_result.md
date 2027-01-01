# `keep_simulation_result`

Keeps a flow study's present result under a name with the design: its numbers and curves, the values of the study's parameters and its settings, no mesh and no flow field. Refused without a result, while it is being solved and when it is out of date. One undo step.

A command of [Simulation: parameters and kept results](../topics/simulation-parameters-and-kept-results.md). Run as `{"cmd": "keep_simulation_result", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The study, such as a propeller, wind turbine, fan, pump, external flow (kind airflow) or aircraft (kind aerodynamics) study, or a static study |
| `result` | string |  |  | no | The result's name; the next free Result 1 when left out |

## Example

```json
{
  "cmd": "keep_simulation_result",
  "name": "Propeller1",
  "result": "Pitch 150"
}
```

## Result

result (the name).

`result`

## Refusals and errors

- Refused without a result, while it is being solved and when it is out of date.

## Also described in

- [Linked wings](../topics/linked-wings.md)
