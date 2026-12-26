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

```json
{
  "id": "my_red",
  "map": "base_color",
  "query": "appearance_image"
}
```

## Result

an embedded image of an appearance's texture set: `data` (base64), `format`, `sha256` ([Textures](../topics/appearances.md#textures), [Texture map sets](../topics/appearances.md#texture-map-sets))

## Also described in

- [Library textures](../topics/library-textures.md)
- [Placing on a hole frame › What a placed part shows](../topics/placing-on-a-hole-frame.md#what-a-placed-part-shows)
- [Appearances › Textures](../topics/appearances.md#textures)
- [Appearances › Texture map sets](../topics/appearances.md#texture-map-sets)
- [Appearances › Built-in wood and panel textures](../topics/appearances.md#built-in-wood-and-panel-textures)
