# `material_dataset`

Searches the built-in dataset of typical material properties and gives the matches with the dataset's license and source.

A query of [Material properties](../topics/material-properties.md). Asked as `{"query": "material_dataset", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `search` |  |  |  |  | (words each found material's name, material, grade or id holds, any case; all when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "material_dataset",
  "search": "6061"
}
```

## Result

`name`, `license` (the third-party dataset's), `caution` (that the values are typical), `sources` (`{name, license}` of each part: `material-properties dataset`, `Apache-2.0`; `MitCad wood and panel materials`, `MIT`), `count` (all its materials), `materials`: `{id, name, class, density, properties, filament, reference}` in the model's units
