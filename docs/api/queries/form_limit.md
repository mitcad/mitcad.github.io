# `form_limit`

Gives the limit surface of a Form's control cage as a triangle mesh, for a quick preview.

A query of [Feature definitions › form › Form queries](../topics/feature-definitions.md#form-queries). Asked as `{"query": "form_limit", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | (a Form) or `cage` (a cage as the definition has it) |
| `levels` |  |  | `3` | no | (1 to 5, default 3) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "levels": 2,
  "query": "form_limit",
  "uid": "F3"
}
```

## Result

a triangle mesh of the limit surface without the kernel: `positions` and `normals` (flat x, y, z), `triangles` (flat, three indices each, counter-clockwise seen from outside), `faces` (each triangle's cage face id), `closed`

## Also described in

- [Feature definitions › form › Form commands](../topics/feature-definitions.md#form-commands)
