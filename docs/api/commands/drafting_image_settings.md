# `drafting_image_settings`

Sets a drawing's image settings, one undo step: image_frame (IMAGEFRAME) 0 draws no frames, 1 frames shown and plotted, 2 shown and not plotted; underlay_snaps (PDFOSNAP) lets the object snaps find the PDF underlays' geometry.

A command of [2D drafting › Images and PDF underlays › `drafting_underlay_layer`, `drafting_detach_image`, `drafting_image_settings`](../topics/2d-drafting.md#drafting_underlay_layer-drafting_detach_image-drafting_image_settings). Run as `{"cmd": "drafting_image_settings", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `image_frame` | integer |  |  | no | The images' frames |
| `underlay_snaps` | boolean |  |  | no | The object snaps find the PDF underlays' geometry |

## Example

```json
{
  "cmd": "drafting_image_settings",
  "drawing": "D1",
  "image_frame": 2
}
```

## Result

drawing, image_frame, underlay_snaps.

## In the reference

```json
{"cmd": "drafting_underlay_layer", "drawing": "D1", "handle": "2B", "layer": "Notes", "on": false}
{"cmd": "drafting_detach_image", "drawing": "D1", "image": "site"}
{"cmd": "drafting_image_settings", "drawing": "D1", "image_frame": 2, "underlay_snaps": true}
```

- `drafting_underlay_layer` turns a layer of an underlay's page off or on for that underlay (`ULAYERS`; kept in the underlay's `MITCAD` extended data, 1000 `ULAYERS` then the layers changed).
- `drafting_detach_image` takes an image file or PDF page out, by its name or its definition's handle, with every image or underlay of it.
- `drafting_image_settings`: `image_frame` (`IMAGEFRAME`: 0 no frames, 1 shown and plotted, 2 shown and not plotted), `underlay_snaps` (`PDFOSNAP`: the object snaps find the underlays' end points, mid points, centers and nearest points).
