# `group_features`

Groups a run of features on the timeline.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "group_features", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `features` | array of string |  |  | yes | The features (uids, in any order), next to each other on the timeline |
| `name` | string |  |  | no | The group's name; the next free Group<n> when left out |

## Example

```json
{
  "cmd": "group_features",
  "features": [
    "F2",
    "F3"
  ],
  "name": "Base"
}
```

## Result

name.

`name`
