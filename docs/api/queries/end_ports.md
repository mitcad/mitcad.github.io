# `end_ports`

Lists the end ports that a Pipe or a Flex item can connect to: those of a feature, of a body or of the whole design.

A query of [Flex items › Flex commands and queries](../topics/flex-items.md#flex-commands-and-queries). Asked as `{"query": "end_ports", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `feature` |  |  |  | no | (optional: only that Pipe's or Flex item's) |
| `body` |  |  |  | no | (optional: only the ports of that body, the one under the pointer; only its faces are looked at) |
| `occurrence` |  |  |  | no | (optional: the path the ports' component was picked at, as a node's `on`) |
| `context` |  |  |  | no | (optional, with `occurrence`: the path `component` is seen at; its first when left out) |
| `component` |  |  |  | no | (optional, with `occurrence`: the component of the item that will use the ports, uid or name; the active one when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "feature": "F7",
  "query": "end_ports"
}
```

## Result

[End ports](../topics/flex-items.md#end-ports)

## Also described in

- [Flex items](../topics/flex-items.md)
- [Flex items › End ports](../topics/flex-items.md#end-ports)
