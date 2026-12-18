# `set_render_settings`

Changes the given fields of the render settings, per section.

A command of [Render settings](../topics/render-settings.md). Run as `{"cmd": "set_render_settings", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `background` | object |  |  | no | What the render shows behind the bodies; the fields given change, null gives a field its default |
| `environment` | object |  |  | no | The light around the design; the fields given change, null gives a field its default |
| `film` | object |  |  | no | The exposure; the fields given change, null gives a field its default |
| `ground` | object |  |  | no | The ground under the design; the fields given change, null gives a field its default |
| `output` | object |  |  | no | The image; the fields given change, null gives a field its default |

- MCP refuses environment.image (an image file read).

## Example

```json
{
  "background": {
    "color": [
      1,
      1,
      1
    ],
    "mode": "color"
  },
  "cmd": "set_render_settings",
  "film": {
    "exposure": 0.5,
    "view_transform": "filmic"
  }
}
```

## Result

changed.

`changed`; undo step `Change Render Settings` unless nothing changes

## In the reference

- The commands change no geometry and recompute nothing. `set_render_settings` is file IO when `environment.image` is a path (null clears it), else the model's own (Classes of commands and queries).

## Also described in

- [Render settings](../topics/render-settings.md)
- [Render settings › Render output](../topics/render-settings.md#render-output)
- [Render settings › Render shots](../topics/render-settings.md#render-shots)
