# `appearance_image`

Gives an image of an appearance's texture set, such as its base color map, as base64 data.

A query of [Queries](../topics/queries.md). Asked as `{"query": "appearance_image", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` |  |  |  |  |  |
| `map` |  |  |  | no | (`base_color` default, `normal`, `roughness`, `metalness`, `occlusion`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

an embedded image of an appearance's texture set: `data` (base64), `format`, `sha256` ([Textures](../topics/commands.md#textures), [Texture map sets](../topics/commands.md#texture-map-sets))

## Also described in

- [Commands › Textures](../topics/commands.md#textures)
- [Commands › Texture map sets](../topics/commands.md#texture-map-sets)
- [Commands › Built-in wood and panel textures](../topics/commands.md#built-in-wood-and-panel-textures)
- [Displacement maps and sets without a base colour image](../topics/displacement-maps-and-sets-without-a-base-colour-image.md)
- [Library textures: CC0 texture sets fetched for library looks](../topics/library-textures-cc0-texture-sets-fetched-for-library-looks.md)
