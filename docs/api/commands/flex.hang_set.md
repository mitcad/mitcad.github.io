# `flex.hang_set`

Changes the hanging item's pins, length or damping, or lets it hang again from its route (one or more of them); changes only the session (no undo step).

A command of [Hanging cables › Hanging cable commands and query](../topics/hanging-cables.md#hanging-cable-commands-and-query). Run as `{"cmd": "flex.hang_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `damping` | number |  |  | no | How strongly the air holds it back, 0 to 1 |
| `length` | number | mm |  | no | The item's length, mm |
| `pins` | array of string |  |  | no | The nodes pinned; the others are let go |
| `restart` | boolean |  | `false` | no | Puts the item back along its route and lets it hang again from there; its pins, length and damping stay unless given |

## Example

```json
{
  "cmd": "flex.hang_set",
  "length": 320
}
```

```json
{
  "cmd": "flex.hang_set",
  "damping": 0.3,
  "pins": [
    "n1"
  ]
}
```

```json
{
  "cmd": "flex.hang_set",
  "restart": true
}
```

## Result

the hanging item (flex, length, segment, at_rest, time, taut, grabbed, damping, polyline, normals, touching, nodes). model_reference {"section": "Hanging cables"}.

the hanging item: `restart` puts the chain back along the route it was let hang from, still, each node where it was there, before the others given; its pins, length and damping stay (the panel's Drop Again); a new length spreads the chain evenly along where it is, its pinned points where they are; a new damping holds it back from the next step on. Refused with none of them (`flex.hang_set takes a restart, pins, a length, a damping or more of them`), for a damping outside 0 to 1 (`the damping must be from 0 to 1, got 1.5`) and for a length not greater than zero

## Refusals and errors

- Refused with none of them (`flex.hang_set takes a restart, pins, a length, a damping or more of them`), for a damping outside 0 to 1 (`the damping must be from 0 to 1, got 1.5`) and for a length not greater than zero

## In the reference

```json
{"cmd": "flex.hang", "flex": "F7", "pins": ["n1", "n4"], "damping": 0.6}
{"cmd": "flex.hang_step", "grab": {"point": [40, 0, 10], "target": [40, 20, 30]}}
{"cmd": "flex.hang_set", "length": 320}
{"cmd": "flex.hang_set", "restart": true}
```

The hanging item, points in the item's component's coordinates (as the `flex` query's):

## Also described in

- [Hanging cables › How a hanging cable moves](../topics/hanging-cables.md#how-a-hanging-cable-moves)
- [Hanging cables › The hanging session](../topics/hanging-cables.md#the-hanging-session)
- [Hanging cables › Hanging cable commands and query](../topics/hanging-cables.md#hanging-cable-commands-and-query)
