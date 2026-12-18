# `decal_outline`

Tells where a decal of a size would lie on a face with a placement, for a preview.

A query of [Decals](../topics/decals.md). Asked as `{"query": "decal_outline", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `face` |  |  |  |  |  |
| `occurrence` |  |  |  |  |  |
| `pixels` |  |  |  |  | and `at` or `center` |
| `angle` |  |  |  |  |  |
| `flip` |  |  |  |  |  |
| `width` |  |  |  |  |  |
| `height` |  |  |  |  |  |
| `lock_aspect` |  |  |  |  | (true when left out) |
| `default_width` | value | mm |  |  | (the width without `width` or `height`, mm; 20 when left out), `opacity` is taken and not used |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

where a decal of an image that many pixels large would lie (a panel's live result): `surface`, `center` (`at` taken onto the face: a panel's X and Y), `size` (`[width, height]`, mm), `corners`, `mesh`
