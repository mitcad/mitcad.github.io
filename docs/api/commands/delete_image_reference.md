# `delete_image_reference`

Deletes an image reference.

A command of [Image references](../topics/image-references.md). Run as `{"cmd": "delete_image_reference", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The image reference by its name (Image1) |

## Example

```json
{
  "cmd": "delete_image_reference",
  "name": "Image1"
}
```

## Result

undo step `Delete Image1`
