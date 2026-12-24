# `flex.hang`

Lets a Flex item hang toward the design's direction of gravity: a session that changes nothing in the design until flex.hang_lock. Refused without a direction of gravity, or for an item without a route.

A command of [Hanging cables › Hanging cable commands and query](../topics/hanging-cables.md#hanging-cable-commands-and-query). Run as `{"cmd": "flex.hang", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `flex` | string |  |  | yes | The Flex item (the feature's uid) |
| `damping` | number |  |  | no | How strongly the air holds it back, 0 to 1 (0.5 when left out) |
| `pins` | array of string |  |  | no | The nodes that stay where they are; left out: both ends and every node attached to a face, an edge, a point or a port |

## Example

```json
{
  "cmd": "flex.hang",
  "flex": "F7"
}
```

```json
{
  "cmd": "flex.hang",
  "damping": 0.6,
  "flex": "F7",
  "pins": [
    "n1",
    "n4"
  ]
}
```

## Result

the hanging item (flex, length, segment, at_rest, time, taut, grabbed, damping, polyline, normals, touching, nodes). model_reference {"section": "Hanging cables"}.

the hanging item (below); an item that hung before is put back first. Refused without a direction of gravity (`set the direction of gravity first`), for a feature that is not a Flex item, an item not made (`the item has not been made; it can hang once it has a route`) or without a route (`the item has no route to hang from`), a section with no thickness, a pin that is no node of the item (`the item has no node n9`) and a damping outside 0 to 1

## Refusals and errors

- Refused without a direction of gravity (`set the direction of gravity first`), for a feature that is not a Flex item, an item not made (`the item has not been made; it can hang once it has a route`) or without a route (`the item has no route to hang from`), a section with no thickness, a pin that is no node of the item (`the item has no node n9`) and a damping outside 0 to 1
- Refused without a direction of gravity, or for an item without a route.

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
- [Hanging cables › Hanging cable commands and query](../topics/hanging-cables.md#hanging-cable-commands-and-query)
