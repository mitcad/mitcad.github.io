# `flex.add_node`

Adds a node to a Flex item, at an end or between two nodes.

A command of [Flex › Commands](../topics/flex.md#commands). Run as `{"cmd": "flex.add_node", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number | mm |  | yes | Where the node goes, [x, y, z] in mm |
| `flex` | string |  |  | yes | The Flex item (the feature's uid) |
| `on` | object |  |  | no | What the node is attached to, a reference: a face ({"body", "face"}), an edge, a vertex, a sketch point, a construction point or the origin; with occurrence and context for geometry of another component |
| `place` | one of `start`, `end` or object |  | `end` | no | Where it goes in the order: "end" (after the last node), "start" (before the first) or {"after": "<node>"} (between that node and the next) |
| `port` | object |  |  | no | The cap face of a Pipe or another Flex item ({"body", "face"} with a face <F>:start or <F>:end; the end_ports query lists them), at the first or the last node only; with occurrence and context for geometry of another component |
| `twist` | number | rad | `0` | no | Radians the section is turned about the route at the node |

## Example

```json
{
  "at": [
    90,
    40,
    0
  ],
  "cmd": "flex.add_node",
  "flex": "F7"
}
```

```json
{
  "at": [
    30,
    10,
    20
  ],
  "cmd": "flex.add_node",
  "flex": "F7",
  "on": {
    "body": "F3.b0",
    "face": "F3:top"
  },
  "place": {
    "after": "n1"
  }
}
```

## Result

flex, node (the node made or changed), nodes (the ids in order), length, warnings. model_reference {"section": "Flex"}.

`node` the new id
