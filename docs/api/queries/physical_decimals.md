# `physical_decimals`

Gives how many decimals the design shows masses, areas and volumes with in Physical Properties and drawing title blocks, or null for the automatic texts.

A query of [Properties › Property value formats](../topics/properties.md#property-value-formats). Asked as `{"query": "physical_decimals", …}`.

## Fields

none

## Example

```json
{
  "query": "physical_decimals"
}
```

## Result

`decimals`: the number of decimals of masses, areas and volumes, or `null` for the automatic texts; `thousands_separator`

## In the reference

**Decimals of physical quantities.** A design keeps how many decimals masses, areas and volumes are shown with: 0 to 6, or none for the automatic texts (a new design's, and a file without the field). It is saved with the design (file field `physical_decimals`, left out for the automatic texts), so everyone who opens the design, and its exported drawings, read the same texts.

## Also described in

- [Properties › Property value formats](../topics/properties.md#property-value-formats)
