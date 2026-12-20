# `decal_image`

Gives the image file of a decal as base64 data.

A query of [Decals](../topics/decals.md). Asked as `{"query": "decal_image", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "name": "Decal1",
  "query": "decal_image"
}
```

## Result

`name`, `format`, `pixels`, `sha256`, `data` (the file's bytes, base64)
