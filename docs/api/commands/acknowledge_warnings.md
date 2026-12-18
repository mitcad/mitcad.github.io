# `acknowledge_warnings`

Marks features' warnings as seen (the timeline's acknowledged), or shows them again; lapses when a warning changes. Failed features are refused.

A command of [Commands › Visibility and display › Acknowledged warnings](../topics/commands.md#acknowledged-warnings). Run as `{"cmd": "acknowledge_warnings", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uids` | array of string |  |  | yes | The features with warnings (uids) |
| `acknowledged` | boolean |  | `true` | no | Acknowledged; false shows them again |

## Example

```json
{
  "cmd": "acknowledge_warnings",
  "uids": [
    "F4"
  ]
}
```

```json
{
  "acknowledged": false,
  "cmd": "acknowledge_warnings",
  "uids": [
    "F4"
  ]
}
```

## Result

undo step `Acknowledge Fillet1` / `Acknowledge 3 Warnings` (`Unacknowledge …` when shown again) unless nothing changes; nothing recomputed

## Refusals and errors

- Failed features are refused.

## Also described in

- [A sketch's own warnings in the sketch query](../topics/a-sketchs-own-warnings-in-the-sketch-query.md)
