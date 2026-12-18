# `flex.attach_node`

Attaches a node to a face, an edge, a point or a port instead, or makes it free in space where it is; give one of on, port and free.

A command of [Flex items › Flex commands and queries](../topics/flex-items.md#flex-commands-and-queries). Run as `{"cmd": "flex.attach_node", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `flex` | string |  |  | yes | The Flex item (the feature's uid) |
| `node` | string |  |  | yes | The node (n<k>) |
| `at` | array of number | mm |  | no | Where on the new face or edge; left out: where the node is now, [x, y, z] in mm |
| `free` | boolean |  | `false` | no | true: the node is free in space where it is |
| `on` | object |  |  | no | What the node is attached to, a reference: a face ({"body", "face"}), an edge, a vertex, a sketch point, a construction point or the origin; with occurrence and context for geometry of another component |
| `port` | object |  |  | no | The cap face of a Pipe or another Flex item ({"body", "face"} with a face <F>:start or <F>:end; the end_ports query lists them), at the first or the last node only; with occurrence and context for geometry of another component |

## Example

```json
{
  "cmd": "flex.attach_node",
  "flex": "F7",
  "free": true,
  "node": "n2"
}
```

```json
{
  "cmd": "flex.attach_node",
  "flex": "F7",
  "node": "n3",
  "on": {
    "body": "F3.b0",
    "face": "F3:side1"
  }
}
```

## Result

flex, node (the node made or changed), nodes (the ids in order), length, warnings. model_reference {"section": "Flex items"}.

the node attached to that instead, or free in space where it is; refused with none or more than one of `on`, `port` and `free` (`flex.attach_node takes one of on, port and free`)

## Refusals and errors

- the node attached to that instead, or free in space where it is; refused with none or more than one of `on`, `port` and `free` (`flex.attach_node takes one of on, port and free`)

## In the reference

The `flex.*` node and item commands change one thing each, as one undo step (`Edit Flex1`), and answer with the item as the change leaves it: `flex` (its uid), `node` (the node made or changed: given by `flex.add_node`, `flex.move_node`, `flex.attach_node` and `flex.set_twist`), `nodes` (the ids in order), `length` and `warnings`.

## Also described in

- [Flex items › Flex warnings, not failures](../topics/flex-items.md#flex-warnings-not-failures)
- [Flex items › Flex commands and queries](../topics/flex-items.md#flex-commands-and-queries)
