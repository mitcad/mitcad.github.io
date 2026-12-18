# `physical_decimals`

Gives how many decimals the design shows masses, areas and volumes with in Physical Properties and drawing title blocks, or null for the automatic texts.

A query of [Decimals of physical properties](../topics/decimals-of-physical-properties.md). Asked as `{"query": "physical_decimals", …}`.

## Fields

none

## Example

The reference has no example of it.

## Result

`{"decimals"}`: the number of decimals, or `null` for the automatic texts

## In the reference

A design keeps how many decimals masses, areas and volumes are shown with: 0 to 6, or none for the automatic texts (designs saved before, and new designs). It is saved with the design (file field `physical_decimals`, left out for the automatic texts), so everyone who opens the design, and its exported drawings, read the same texts.

## Also described in

- [Property value formats](../topics/property-value-formats.md)
- [Decimals of physical properties](../topics/decimals-of-physical-properties.md)
