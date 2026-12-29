# `cam_edge_path`

Gives the edges of a body between the ones picked for a CAM operation: the shortest way along its edges to one more edge, or the ways that close the picked ones into an outline.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_edge_path", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `body` |  |  |  |  |  |
| `picked` |  |  |  |  | (edge names) |
| `brought` |  |  |  |  | (none; those of them nobody clicked) |
| `to` |  |  |  |  | (an edge name; left out: close them) |
| `small` |  |  |  |  | (false) |
| `occurrence` |  |  |  |  | `any_height` as for `cam_edge_chain` |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F2.b0",
  "picked": [
    "E{F2:end_b|F2:side(c1)}"
  ],
  "query": "cam_edge_path",
  "setup": 1,
  "to": "E{F2:end_b|F2:side(c3)}"
}
```

## Result

`{edges, closed, across}`: the edges between the picked ones ([Select Chain](../topics/cam-an-operations-fields.md#select-chain-the-outline-of-an-edge))

## Also described in

- [CAM: an operation's fields › Select Chain: the outline of an edge](../topics/cam-an-operations-fields.md#select-chain-the-outline-of-an-edge)
