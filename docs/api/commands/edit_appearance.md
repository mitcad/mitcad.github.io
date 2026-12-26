# `edit_appearance`

Changes the given parameters of a document appearance (id).

A command of [Appearances](../topics/appearances.md). Run as `{"cmd": "edit_appearance", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `base_color` | array of number |  |  | no | The base colour: sRGB [r, g, b], each in [0, 1] |
| `based_on` | string |  |  | no | create_appearance only: the library or document appearance whose parameters it starts from (the defaults without it) |
| `class` | one of `metal`, `plastic`, `fdm_plastic`, `resin`, `wood`, `other`, `null` |  |  | no | Its class; null or other: none |
| `coat` | number |  |  | no | Clear coat, 0 to 1 |
| `coat_roughness` | number |  |  | no | The clear coat's roughness, 0 to 1 |
| `emission` | number |  |  | no | Emitted light, 0 to 1000 |
| `emission_color` | array of number |  |  | no | The emitted light's colour: sRGB [r, g, b], each in [0, 1] |
| `filament_rgba` | boolean |  |  | no | Whether a Bambu-family slicer gets the filament's colour with the opacity as its alpha (#RRGGBBAA); an imported #RRGGBBAA filament colour sets it. Left out: as it is (false for a new one: #RRGGBB) |
| `id` | string |  |  | no | create: its id (letters, digits, _ and -; the next free custom<n> when left out); edit: the appearance changed (needed: the API refuses an edit without it) |
| `ior` | number |  |  | no | The index of refraction, 1 to 5 |
| `metalness` | number |  |  | no | Metalness, 0 to 1 |
| `name` | string |  |  | no | Its name (Appearance<n> when left out) |
| `opacity` | number |  |  | no | Opacity, 0 to 1 |
| `roughness` | number |  |  | no | Roughness, 0 to 1 |
| `specular` | number |  |  | no | Specular, 0 to 1 |
| `texture` | object or null | mm or rad |  | no | The texture, or null for none: an image repeated over the body (path, or data: the image's bytes as base64 with path the file's name), size [width, height] in mm (default [100, 100]), rotation (radians), projection, and the set's other maps (normal, roughness, metalness, occlusion, displacement: each {path or data, channel, factor}; the displacement map's amount in mm, default 0.5), source, and tint (a colour multiplying the image's); path may be left out when another map has an image |
| `transmission` | number |  |  | no | Transmission (see-through like glass), 0 to 1 |

- id is needed.
- MCP refuses a texture (or texture map) read from a file (path without data): give the image as data (base64).

## Example

```json
{
  "cmd": "edit_appearance",
  "id": "red_gloss",
  "roughness": 0.4,
  "texture": null
}
```

## Result

undo step `Edit Appearance Red` unless nothing changes; the library's are refused (copy one with `based_on`)

## Refusals and errors

- undo step `Edit Appearance Red` unless nothing changes; the library's are refused (copy one with `based_on`)

## In the reference

- **Classes:** `create_appearance` and `edit_appearance` are file IO when a texture reads a file (its base colour image or a map with neither `data` nor `"embedded": true`), else the model's own, which MCP runs (Classes of commands and queries).

## Also described in

- [Translucent filament colours](../topics/translucent-filament-colours.md)
- [Appearances](../topics/appearances.md)
- [Appearances › Texture map sets](../topics/appearances.md#texture-map-sets)
