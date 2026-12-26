# `print_job`

Tells what a print job would send for bodies and a slicer (their materials, plates and settings), before it is sent.

A query of [Print jobs: geometry only or a print project](../topics/print-jobs-geometry-only-or-a-print-project.md). Asked as `{"query": "print_job", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | (uid or name, in the list's order) |
| `dialect` |  |  |  | no | (the slicer), optional `materials` (the job's choices so far per body: a material id or `null`; bodies not listed take the design's material, their own or their component's, else `null`; unless every… |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
[
  {
    "bodies": [
      "Body1",
      "Body2"
    ],
    "dialect": "bambu_studio",
    "query": "print_job"
  },
  {
    "bodies": [
      "Body1",
      "Body2"
    ],
    "choose": {
      "body": "Body1",
      "material": "pla"
    },
    "dialect": "bambu_studio",
    "query": "print_job"
  }
]
```

## Result

answer: `delivery`, `status`, `bodies`, `common`, `printer`, `process`, `notes`, `left_out`, `settings_notice`, `capabilities`, and `refused` for a refused choice (below)

## Refusals and errors

- `delivery`, `status`, `bodies`, `common`, `printer`, `process`, `notes`, `left_out`, `settings_notice`, `capabilities`, and `refused` for a refused choice (below)

## In the reference

The **`print_job`** query answers what a job sends, before Send:

```json
[{"query": "print_job", "bodies": ["Body1", "Body2"], "dialect": "bambu_studio"},
 {"query": "print_job", "bodies": ["Body1", "Body2"], "dialect": "bambu_studio",
  "choose": {"body": "Body1", "material": "pla"}}]
```

The export then takes the list as `"print_materials": {"Body1": "pla", "Body2": "pla"}`.

## Also described in

- [Print jobs: geometry only or a print project](../topics/print-jobs-geometry-only-or-a-print-project.md)
