# `drafting_set_attributes`

Sets attribute values of a 2D drafting block reference by tag. One undo step.

A command of [2D drafting › Blocks › `drafting_set_attributes`](../topics/2d-drafting.md#drafting_set_attributes). Run as `{"cmd": "drafting_set_attributes", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `handle` | string |  |  | yes | An entity's handle, hexadecimal |
| `values` | object |  |  | yes | Attribute values by tag (any case) |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |

## Example

```json
{
  "cmd": "drafting_set_attributes",
  "drawing": "D1",
  "handle": "2C",
  "values": {
    "NUMBER": "D8"
  }
}
```

## Result

drawing, handle.

## Refusals and errors

- The values of a block reference's attributes by tag; refused for a tag it does not have or a reference on a locked layer.

## In the reference

```json
{"cmd": "drafting_set_attributes", "drawing": "D1", "handle": "2C",
 "values": {"NUMBER": "D8"}}
```

- The values of a block reference's attributes by tag; refused for a tag it does not have or a reference on a locked layer. One undo step. Answer: `drawing`, `handle`.
