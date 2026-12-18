# `flex.move_node`

Moves a node: a free node to the point, an attached one to the point of its face, edge or point nearest to it (it stays attached).

A command of [Flex items › Flex commands and queries](../topics/flex-items.md#flex-commands-and-queries). Run as `{"cmd": "flex.move_node", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number | mm |  | yes | Where it goes, [x, y, z] in mm |
| `flex` | string |  |  | yes | The Flex item (the feature's uid) |
| `node` | string |  |  | yes | The node (n<k>) |

## Example

```json
{
  "at": [
    30,
    15,
    20
  ],
  "cmd": "flex.move_node",
  "flex": "F7",
  "node": "n2"
}
```

## Result

flex, node (the node made or changed), nodes (the ids in order), length, warnings. model_reference {"section": "Flex items"}.

the node put there: a free node at the point, an attached one at the point of its face, edge or point nearest to it (its attachment stays)

## In the reference

The `flex.*` node and item commands change one thing each, as one undo step (`Edit Flex1`), and answer with the item as the change leaves it: `flex` (its uid), `node` (the node made or changed: given by `flex.add_node`, `flex.move_node`, `flex.attach_node` and `flex.set_twist`), `nodes` (the ids in order), `length` and `warnings`.

## Also described in

- [Flex items › Flex commands and queries](../topics/flex-items.md#flex-commands-and-queries)
