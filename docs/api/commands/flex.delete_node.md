# `flex.delete_node`

Deletes a node; the route goes straight from the node before to the node after. Refused when two nodes would not be left.

A command of [Flex › Commands](../topics/flex.md#commands). Run as `{"cmd": "flex.delete_node", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `flex` | string |  |  | yes | The Flex item (the feature's uid) |
| `node` | string |  |  | yes | The node (n<k>) |

## Example

```json
{
  "cmd": "flex.delete_node",
  "flex": "F7",
  "node": "n3"
}
```

## Result

flex, node (the node made or changed), nodes (the ids in order), length, warnings. model_reference {"section": "Flex"}.

the route goes straight from the node before to the node after; refused when two nodes would not be left

## Refusals and errors

- the route goes straight from the node before to the node after; refused when two nodes would not be left
- Refused when two nodes would not be left.
