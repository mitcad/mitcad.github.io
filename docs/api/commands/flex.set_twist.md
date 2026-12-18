# `flex.set_twist`

Sets a node's twist: radians the section is turned about the route there, right hand about the route's direction (a half turn of a flat cable is pi).

A command of [Flex › Commands](../topics/flex.md#commands). Run as `{"cmd": "flex.set_twist", …}`.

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

flex, node (the node made or changed), nodes (the ids in order), length, warnings. model_reference {"section": "Flex"}.
