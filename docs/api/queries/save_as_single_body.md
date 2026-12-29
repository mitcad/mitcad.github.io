# `save_as_single_body`

Tells how many visible solid bodies saving the design or an occurrence as one body would take, the surface and mesh bodies it would leave out, and why nothing can be saved when that is so. Nothing changes.

A query of [Import and export › Saving an assembly as a single body](../topics/import-and-export.md#saving-an-assembly-as-a-single-body). Asked as `{"query": "save_as_single_body", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` |  |  |  |  | (as the command's) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "occurrence": "O1",
  "query": "save_as_single_body"
}
```

## Result

`name`, `solids`, `surfaces`, `meshes`, `left_out`, `blocked` (why nothing can be saved, or null)

## Also described in

- [Wing Structure: ribs and spars made to a wing › Bodies, components and materials](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md#bodies-components-and-materials)
- [Import and export › Saving an assembly as a single body](../topics/import-and-export.md#saving-an-assembly-as-a-single-body)
