# `rename_image_reference`

Renames an image reference.

A command of [Image references](../topics/image-references.md). Run as `{"cmd": "rename_image_reference", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The image reference by its name (Image1) |
| `new_name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_image_reference",
  "name": "Image1",
  "new_name": "Front photo"
}
```

## Result

undo step `Rename Image1`
