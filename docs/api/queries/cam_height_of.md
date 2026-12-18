# `cam_height_of`

Gives the work Z of a vertex, point, level edge or flat level face in a CAM setup's work coordinates, for an operation's heights, or why it is not level.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_height_of", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `at` |  |  |  |  | (a vertex, a sketch point, a point, an edge or a face, as an operation's inputs name them) |
| `occurrence` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "at": {
    "body": "F1.b0",
    "face": "F1:top"
  },
  "query": "cam_height_of",
  "setup": 1
}
```

## Result

`{z}`: the work Z, in the setup's work coordinates ([a height picked in the model](../topics/cam-an-operations-fields.md#a-height-picked-in-the-model))

## Also described in

- [CAM: an operation's fields › A height picked in the model](../topics/cam-an-operations-fields.md#a-height-picked-in-the-model)
