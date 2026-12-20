# `drafting_insert_block`

Inserts a reference of a 2D drafting block on top of a drawing's model space or a sheet's paper space: its insertion point, scale, rotation and a rectangular array of copies, and its attributes' values (those left out take their defaults). The block stays one definition however many references show it. One undo step.

A command of [2D drafting › `drafting_insert_block`](../topics/2d-drafting.md#drafting_insert_block). Run as `{"cmd": "drafting_insert_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number |  |  | yes |  |
| `block` | string |  |  | yes | The block, by name or handle |
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `column_spacing` | number |  |  | no | Between the columns, in the reference's own directions |
| `columns` | integer |  |  | no |  |
| `layer` | string |  |  | no | Its layer, by name or handle; left out, the current one |
| `rotation` | number | rad |  | no | Radians, counter-clockwise |
| `row_spacing` | number |  |  | no |  |
| `rows` | integer |  |  | no |  |
| `scale` | number or array of number |  |  | no | One scale for both directions, or [x, y]; not 0; 1 by default |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |
| `values` | object |  |  | no | Attribute values by tag (any case) |

## Example

```json
{
  "at": [
    100,
    0
  ],
  "block": "Door",
  "cmd": "drafting_insert_block",
  "drawing": "D1",
  "rotation": 0.5,
  "scale": 2,
  "values": {
    "NUMBER": "D7"
  }
}
```

## Result

drawing, handle.

## Refusals and errors

- `block`: by name or handle; `at`; `scale`: one number or `[x, y]`, not 0, 1 by default; `rotation` (radians); `columns`, `rows` (from 1) and `column_spacing`, `row_spacing`; `values`: attribute values by tag in any case (an unknown tag is refused; those left out take their defaults); `layer` by name or handle (left out, the current one).

## In the reference

```json
{"cmd": "drafting_insert_block", "drawing": "D1", "block": "Door",
 "at": [100, 0], "scale": 2, "rotation": 1.5707963267948966,
 "values": {"NUMBER": "D7"}}
```

- `block`: by name or handle; `at`; `scale`: one number or `[x, y]`, not 0, 1 by default; `rotation` (radians); `columns`, `rows` (from 1) and `column_spacing`, `row_spacing`; `values`: attribute values by tag in any case (an unknown tag is refused; those left out take their defaults); `layer` by name or handle (left out, the current one).
- On top of the space's draw order. One undo step. Answer: `drawing`, `handle`.
