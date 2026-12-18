# `property_search`

Finds the components, occurrences and bodies whose properties match a key, or a key with a comparison such as `Mass > 10 kg`.

A query of [Properties](../topics/properties.md). Asked as `{"query": "property_search", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `text` |  |  |  |  | `Key` or `Set/Key`, with a comparison `=`, `!=`, `<`, `<=`, `>`, `>=` (numbers and dates in order, quantities in units: `Mass > 10 kg`) or `~` (contains), or without one (the key is there) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`matches`: every component, occurrence (with its inherited values) and body at the marker with a matching property, in that order: `level`, `owner`, `name`, `component`, `set`, `key`, `text`, `inherited`. Computed values only when the search names one; a value that refers to other values is compared as it is filled in

## Also described in

- [Property value formats](../topics/property-value-formats.md)
- [Property values that refer to other values, and linked designs' properties](../topics/property-values-that-refer-to-other-values-and-linked-designs-properties.md)
- [Bill of Materials kinds and the Sheet Metal list](../topics/bill-of-materials-kinds-and-the-sheet-metal-list.md)
