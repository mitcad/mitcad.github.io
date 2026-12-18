# `set_sketch_dimensions_shown`

Show Dimensions of a sketch: its dimensions drawn while it is shown and not edited.

A command of [Show Dimensions of a sketch](../topics/show-dimensions-of-a-sketch.md). Run as `{"cmd": "set_sketch_dimensions_shown", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `shown` | boolean |  |  | yes | Drawn or not |
| `sketch` | string |  |  | yes | The sketch |

## Example

```json
{
  "cmd": "set_sketch_dimensions_shown",
  "shown": true,
  "sketch": "F1"
}
```

## Result

undo step `Show Dimensions of Sketch1` / `Hide Dimensions of Sketch1` unless nothing changes; nothing recomputed; a feature that is not there, or one that is not a planar sketch (a 3D sketch, a plane), is refused

## Refusals and errors

- undo step `Show Dimensions of Sketch1` / `Hide Dimensions of Sketch1` unless nothing changes; nothing recomputed; a feature that is not there, or one that is not a planar sketch (a 3D sketch, a plane), is refused

## In the reference

```json
{"cmd": "set_sketch_dimensions_shown", "sketch": "F1", "shown": true}
```

## Also described in

- [Show Dimensions of a sketch](../topics/show-dimensions-of-a-sketch.md)
