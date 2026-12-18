# `end_ports`

Lists the end ports that a Pipe or a Flex item can connect to: those of a feature, of a body or of the whole design.

A query of [Flex › Queries](../topics/flex.md#queries). Asked as `{"query": "end_ports", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `feature` |  |  |  | no | (optional: only that Pipe's or Flex item's) |
| `body` |  |  |  | no | (optional: only the ports of that body, the one under the pointer; only its faces are looked at), `occurrence` and `context` (optional: where the ports' component was picked, as a node's `on`) |
| `component` |  |  |  | no | (optional, with `occurrence`: the component of the item that will use the ports; the active one when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

[End ports](../topics/flex.md#end-ports)

## Also described in

- [Flex](../topics/flex.md)
- [Flex › End ports](../topics/flex.md#end-ports)
