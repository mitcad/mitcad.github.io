# `drafting_annotation_scale`

Sets a drawing's current annotation scale ($CANNOSCALE) in one undo step: a scale of its scale list, by name or ratio. New text, dimensions, leaders, hatches and block references of an annotative style or block take it, and the model space's own view shows their representations at it.

A command of [2D drafting › Annotation scaling › `drafting_annotation_scale`](../topics/2d-drafting.md#drafting_annotation_scale). Run as `{"cmd": "drafting_annotation_scale", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `scale` | string |  |  | yes | A scale of the list, by name or ratio (1:50) |

## Example

```json
{
  "cmd": "drafting_annotation_scale",
  "drawing": "D1",
  "scale": "1:50"
}
```

## Result

drawing, scales, current, own_list.

## Refusals and errors

- Sets `$CANNOSCALE` to a scale of the list, by name or ratio; refused for one the list lacks.

## In the reference

```json
{"cmd": "drafting_annotation_scale", "drawing": "D1", "scale": "1:50"}
```

- Sets `$CANNOSCALE` to a scale of the list, by name or ratio; refused for one the list lacks. One undo step. Answer: `drawing`, `scales`, `current`, `own_list` (as `drafting_scales`).

## Also described in

- [2D drafting › Annotation scaling › `drafting_scale_list`](../topics/2d-drafting.md#drafting_scale_list)
