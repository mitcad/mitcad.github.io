# `export_materials`

Gives materials as JSON or CSV for saving to a file.

A query of [Material properties](../topics/material-properties.md). Asked as `{"query": "export_materials", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `format` |  |  |  |  | (`json` or `csv`) |
| `ids` |  |  |  |  | (the design's and built-in materials; the design's own when left out and no `materials` are given) |
| `materials` |  |  |  |  | (materials given whole, as `materials` or `library_items` list them: a library's items) |
| `units` |  |  |  |  | (the design's when left out) |
| `temperature` |  |  |  |  | (the preferred unit when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "format": "csv",
  "query": "export_materials"
}
```

## Result

`text` (the file), `count`, `format`, `units`, `temperature`
