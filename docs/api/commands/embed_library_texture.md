# `embed_library_texture`

Embeds a texture set in the design for a library appearance: the look then shows that texture in this design, which keeps it. Every image is embedded (data, or embedded with image_sha256 of an image the design has). No undo step: undo keeps it; the design is modified until saved. null takes it away.

A command of [Library textures](../topics/library-textures.md). Run as `{"cmd": "embed_library_texture", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `appearance` | string |  |  | yes | The library appearance (the appearances query lists its online_texture) |
| `texture` | object or null | mm or rad |  | no | The texture, or null for none: an image repeated over the body (path, or data: the image's bytes as base64 with path the file's name), size [width, height] in mm (default [100, 100]), rotation (radians), projection, and the set's other maps (normal, roughness, metalness, occlusion, displacement: each {path or data, channel, factor}; the displacement map's amount in mm, default 0.5), source, and tint (a colour multiplying the image's); path may be left out when another map has an image |

## Example

```json
{
  "appearance": "wood_walnut",
  "cmd": "embed_library_texture",
  "texture": null
}
```

## Result

changed.

`changed` (false when the design had that very set, or none to take away); no undo step

## In the reference

Each library appearance whose surface shows names a CC0 texture set on the internet: every wood, plywood and panel, every metal, the black plastic and the rubber. The model never uses the network: the application fetches a set when its look becomes used in the design and embeds it with `embed_library_texture`.

```json
{"query": "appearances"}
{"cmd": "embed_library_texture", "appearance": "wood_walnut", "texture": {"path": "walnut_veneer_diff_2k.jpg", "data": "<base64>", "size": [1800, 1800], "rotation": 1.5708, "projection": "grain", "normal": {"path": "walnut_veneer_nor_gl_2k.jpg", "data": "<base64>"}, "source": {"id": "polyhaven", "asset": "walnut_veneer", "resolution": "2k", "license": "CC0-1.0", "url": "https://polyhaven.com/a/walnut_veneer"}}}
{"cmd": "embed_library_texture", "appearance": "wood_walnut", "texture": null}
```

## Also described in

- [Library textures](../topics/library-textures.md)
- [Appearances](../topics/appearances.md)
- [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md)
