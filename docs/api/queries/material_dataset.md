# `material_dataset`

Searches the built-in dataset of typical material properties and gives the matches with the dataset's license and source.

A query of [Material properties](../topics/material-properties.md). Asked as `{"query": "material_dataset", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `search` |  |  |  |  | (words each found material's name, material, grade, id or other names hold, any case; all when left out) |
| `region` |  |  |  |  | (`european` or `american`: only the grades of that region's standards; every material, those of no region too, when left out; another word is refused) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "material_dataset",
  "search": "6061"
}
```

## Result

`name`, `license` (the third-party dataset's), `caution` (to check the values against the supplier's data), `sources` (`{name, license}` of each part: `material-properties dataset`, `Apache-2.0`; `MitCad wood and panel materials`, `MIT`; `MitCad European material grades`, `MIT`), `count` (all its materials), `materials`: `{id, name, class, density, properties, filament, reference, appearance}` in the model's units (`appearance`: the look a material made from it gets), with `region` (`european`, or `american` for the third-party dataset's metals; none for the printing materials, woods and panels) and, for a European grade, `other_names` (its number, older names and American counterpart, by which it is found), `values` (by property, `density` too: `{kind, source, of, from, to, gauge}`, `kind` `minimum`, `typical` or `characteristic`, `source` in words with its address, `of` `thickness` or `diameter` and `from`, `to` the sizes in mm the value holds for, `gauge` an elongation's gauge length; what does not apply is left out) and `missing` (the properties no public source gives)

## Refusals and errors

- `search` (words each found material's name, material, grade, id or other names hold, any case; all when left out), `region` (`european` or `american`: only the grades of that region's standards; every material, those of no region too, when left out; another word is refused)

## Also described in

- [What a material cuts like](../topics/what-a-material-cuts-like.md)
