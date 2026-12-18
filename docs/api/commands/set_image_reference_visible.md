# `set_image_reference_visible`

Shows or hides an image reference.

A command of [Image references](../topics/image-references.md). Run as `{"cmd": "set_image_reference_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The image reference by its name (Image1) |
| `visible` | boolean |  |  | yes |  |

## Example

```json
{
  "cmd": "set_image_reference_visible",
  "name": "Image1",
  "visible": false
}
```

## Result

undo step `Show Image1` / `Hide Image1` unless nothing changes
