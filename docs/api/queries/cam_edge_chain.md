# `cam_edge_chain`

Gives the loop of edges round the face beside an edge that is level with a CAM setup's work plane, in order from the edge: the whole outline one picked edge stands for.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_edge_chain", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  | (id or name) |
| `body` |  |  |  |  |  |
| `edge` |  |  |  |  | (its name) |
| `occurrence` |  |  |  |  | (the path it was picked in, as an operation's input; left out: the body's only placement) |
| `any_height` |  |  |  |  | (true for the Boundary of a 3-axis operation; false) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F2.b0",
  "edge": "E{F2:end_b|F2:side(c1)}",
  "query": "cam_edge_chain",
  "setup": 1
}
```

## Result

`{face, edges}`: the level face's name and the loop's edge names in order ([Select Chain](../topics/cam-an-operations-fields.md#select-chain-the-outline-of-an-edge))

## Also described in

- [CAM: an operation's fields › Select Chain: the outline of an edge](../topics/cam-an-operations-fields.md#select-chain-the-outline-of-an-edge)
