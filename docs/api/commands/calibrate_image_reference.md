# `calibrate_image_reference`

Scales an image reference so that two points or two pixels lie a distance apart.

A command of [Image references](../topics/image-references.md). Run as `{"cmd": "calibrate_image_reference", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `distance` | number | mm |  | yes | Their distance, mm |
| `name` | string |  |  | yes | The image reference by its name (Image1) |
| `pixels` | array of array of number |  |  | no | Instead of points: two pixels [u, v] |
| `points` | array of array of number |  |  | no | Instead of pixels: two design points |

## Example

```json
{
  "cmd": "calibrate_image_reference",
  "distance": 450,
  "name": "Image1",
  "pixels": [
    [
      112,
      640
    ],
    [
      1530,
      640
    ]
  ]
}
```

## Result

scale (a pixel's new size, mm).

`scale`, the new size of a pixel; undo step `Calibrate Image1`. Refused: two points that are the same pixel

## Refusals and errors

- The design file keeps them as `"image_references"`, each with its settings (`visible` left out when shown, `center`, `angle` and `flip` when not zero) and `image`: `{format, width, height, data}` (`data` base64); a file whose bytes are not the image its fields say, or with a name twice, is refused.
- Refused: two points that are the same pixel

## In the reference

```json
{"cmd": "insert_image_reference", "path": "plan.png", "plane": "xy", "at": [0, 0, 0]}
{"cmd": "calibrate_image_reference", "name": "Image1", "pixels": [[112, 640], [1530, 640]], "distance": 450}
{"cmd": "edit_image_reference", "name": "Image1", "opacity": 0.35, "through": true}
```

The design file keeps them as `"image_references"`, each with its settings (`visible` left out when shown, `center`, `angle` and `flip` when not zero) and `image`: `{format, width, height, data}` (`data` base64); a file whose bytes are not the image its fields say, or with a name twice, is refused. They are left out when there are none.

## Also described in

- [Image references](../topics/image-references.md)
