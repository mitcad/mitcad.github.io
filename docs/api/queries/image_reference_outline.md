# `image_reference_outline`

Tells where an image with a number of pixels would lie on a plane with a placement: its corners, for a preview.

A query of [Image references](../topics/image-references.md). Asked as `{"query": "image_reference_outline", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `plane` |  |  |  |  |  |
| `occurrence` |  |  |  |  |  |
| `pixels` |  |  |  |  | and `at` or `center` |
| `angle` |  |  |  |  |  |
| `flip` |  |  |  |  | `scale` or `width` (96 to the inch when neither) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "at": [
    0,
    0,
    0
  ],
  "pixels": [
    1600,
    1200
  ],
  "plane": "xy",
  "query": "image_reference_outline",
  "width": 400
}
```

## Result

`corners`: where an image of that many pixels would lie (a panel's preview); `center`: its centre in the plane's frame (`at` projected onto the plane: a panel's X and Y)
