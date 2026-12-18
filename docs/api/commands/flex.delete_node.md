# `flex.delete_node`

Deletes a node; the route goes straight from the node before to the node after. Refused when two nodes would not be left.

A command of [Flex items › Flex commands and queries](../topics/flex-items.md#flex-commands-and-queries). Run as `{"cmd": "flex.delete_node", …}`.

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

flex, node (the node made or changed), nodes (the ids in order), length, warnings. model_reference {"section": "Flex items"}.

the route goes straight from the node before to the node after; refused when two nodes would not be left (`the item needs at least two nodes; delete the item instead`); no `node` in the answer

## Refusals and errors

- the route goes straight from the node before to the node after; refused when two nodes would not be left (`the item needs at least two nodes; delete the item instead`); no `node` in the answer
- Refused when two nodes would not be left.
