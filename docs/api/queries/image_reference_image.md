# `image_reference_image`

Gives the image file of an image reference as base64 data.

A query of [Image references](../topics/image-references.md). Asked as `{"query": "image_reference_image", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "name": "Image1",
  "query": "image_reference_image"
}
```

## Result

`name`, `format`, `pixels`, `sha256`, `data` (the file's bytes, base64)
