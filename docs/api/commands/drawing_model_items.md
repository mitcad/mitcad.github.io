# `drawing_model_items`

The given views of a sheet (all its views when none are) retrieve the sketch dimensions and the model's annotations they see square on; true switches each on, false leaves it. One undo step.

A command of [The model's items in drawing views](../topics/the-models-items-in-drawing-views.md). Run as `{"cmd": "drawing_model_items", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `model_annotations` | boolean |  | `true` | no | The model's annotations |
| `sheet` | integer |  |  | no | The sheet, from 0 (default 0) |
| `sketch_dimensions` | boolean |  | `true` | no | Sketch dimensions |
| `views` | array of integer |  |  | no | The views by their ids; all the sheet's when left out |

## Example

```json
{
  "cmd": "drawing_model_items",
  "drawing": "D1",
  "model_annotations": false,
  "views": [
    1,
    2
  ]
}
```

## Result

`views` (those acted on), `switched` (those that changed); one undo step `Model Items on Sheet1 of Drawing1`, none when nothing changes; refused for a cut sheet, a view the sheet has not, and both `false`

## Refusals and errors

- `views` (those acted on), `switched` (those that changed); one undo step `Model Items on Sheet1 of Drawing1`, none when nothing changes; refused for a cut sheet, a view the sheet has not, and both `false`

## Also described in

- [Visibility and display › The eyes of a component's folders](../topics/visibility-and-display.md#the-eyes-of-a-components-folders)
