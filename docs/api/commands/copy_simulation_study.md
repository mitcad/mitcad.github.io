# `copy_simulation_study`

Copies a simulation study: a new study with the same type, bodies, settings, materials, supports, loads, contacts and probes, without its mesh and results. One undo step.

A command of [Simulation studies](../topics/simulation-studies.md). Run as `{"cmd": "copy_simulation_study", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The study to copy |
| `new_name` | string |  |  | no | The copy's name; "<name> Copy" (numbered when taken) when left out |

## Example

```json
{
  "cmd": "copy_simulation_study",
  "name": "Bracket",
  "new_name": "Bracket thicker"
}
```

## Result

name.

`name`; the study's type, bodies, settings, materials, supports, loads, contacts and probes, without its mesh and results; undo step `Add Bracket Copy`

## Also described in

- [Simulation: copies, contours and views side by side](../topics/simulation-copies-contours-and-views-side-by-side.md)
