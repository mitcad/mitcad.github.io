# `form_cage`

Gives a Form's control cage: its vertices, edges, faces and creases, as an editor draws and picks them.

A query of [Feature definitions › form › Form queries](../topics/feature-definitions.md#form-queries). Asked as `{"query": "form_cage", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "form_cage",
  "uid": "F3"
}
```

## Result

`uid`, `name`, `vertices` [{`id`, `at`, `mirror`, `corner`}], `edges` [{`vertices` [a, b], `boundary`, `creased`, `sharpness` (a semi-sharp crease's)}], `faces` [{`id`, `vertices`, `center`, `normal`, `mirror`, `name`: the reference that finds its faces on the body, `F3:cage(2)`}], `closed`, `symmetry`, `stored`: the cage as the definition has it. The whole cage, mirrored half and all: what an editor draws and picks

## Also described in

- [Feature definitions › form › Form commands](../topics/feature-definitions.md#form-commands)
