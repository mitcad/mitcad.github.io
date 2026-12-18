# `flex.set_twist`

Sets a node's twist: radians the section is turned about the route there, right hand about the route's direction (a half turn of a flat cable is pi).

A command of [Flex items › Flex commands and queries](../topics/flex-items.md#flex-commands-and-queries). Run as `{"cmd": "flex.set_twist", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `flex` | string |  |  | yes | The Flex item (the feature's uid) |
| `node` | string |  |  | yes | The node (n<k>) |
| `twist` | number | rad |  | yes | The twist, radians |

## Example

```json
{
  "cmd": "flex.set_twist",
  "flex": "F7",
  "node": "n2",
  "twist": 1.5
}
```

## Result

flex, node (the node made or changed), nodes (the ids in order), length, warnings. model_reference {"section": "Flex items"}.

## In the reference

The `flex.*` node and item commands change one thing each, as one undo step (`Edit Flex1`), and answer with the item as the change leaves it: `flex` (its uid), `node` (the node made or changed: given by `flex.add_node`, `flex.move_node`, `flex.attach_node` and `flex.set_twist`), `nodes` (the ids in order), `length` and `warnings`.

## Also described in

- [Flex items › Flex commands and queries](../topics/flex-items.md#flex-commands-and-queries)
