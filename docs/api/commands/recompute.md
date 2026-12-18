# `recompute`

Recomputes the design.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "recompute", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `all` | boolean |  |  | no | Every feature evaluated again from the start, without cached or stored results |

## Example

```json
{
  "cmd": "recompute"
}
```

```json
{
  "all": true,
  "cmd": "recompute"
}
```

## Result

notices (when an older design's drawings were pinned to what they show); with all, changed (whether it made the undo step Recompute All).

`notices`: one information for each drawing of an older design file whose views were pinned to the bodies shown (*Drawings in the design*), when there are any; with `all`, `changed`

## Also described in

- [Feature definitions › combine › A Combine that leaves the solid geometry unchanged](../topics/feature-definitions.md#a-combine-that-leaves-the-solid-geometry-unchanged)
- [Views › Base views](../topics/views.md#base-views)
- [Cell Grid](../topics/cell-grid.md)
