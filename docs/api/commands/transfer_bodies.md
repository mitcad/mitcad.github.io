# `transfer_bodies`

Body Transfer: moves bodies into an existing component on the timeline.

A command of [Body transfers](../topics/body-transfers.md). Run as `{"cmd": "transfer_bodies", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` | array of string |  |  | yes | The bodies (body uids, F2.b0) |
| `destination` | object |  |  | yes | The component they go into |
| `name` | string |  |  | no | The transfer feature's name |
| `source_occurrence` | string |  |  | no | Where they are seen; default the first path to their component: occurrence ids from the root, "O1/O4"; "" the root itself |

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "cmd": "transfer_bodies",
  "destination": {
    "component": "C2",
    "occurrence": "O1"
  }
}
```

## Result

uid, name (the transfer feature), component, component_name, bodies. The transfer_bodies query lists the components they can go into.

`uid`, `name`, `component`, `component_name`, `bodies`

## Refusals and errors

- Refused, changing nothing, when the bodies are not of one component at the marker, the destination is their component, a linked component or a library part, the policy refuses it, or the transfer (or a feature that worked before) would fail.
- Features after the marker are not computed: one of the source that works on a moved body later fails when the marker passes it, with the reason above.

## In the reference

`transfer_bodies` adds the feature at the marker in the destination, one undo step `Move Body1 into Bracket` (`Move 2 bodies into Bracket`). Refused, changing nothing, when the bodies are not of one component at the marker, the destination is their component, a linked component or a library part, the policy refuses it, or the transfer (or a feature that worked before) would fail. Features after the marker are not computed: one of the source that works on a moved body later fails when the marker passes it, with the reason above.

## Also described in

- [Body transfers](../topics/body-transfers.md)
- [Selection sets](../topics/selection-sets.md)
