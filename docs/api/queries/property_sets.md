# `property_sets`

Gives the properties of a body, an occurrence or a component at each level, the most specific first; on request also their computed values.

A query of [Properties](../topics/properties.md). Asked as `{"query": "property_sets", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  |  |
| `occurrence` |  |  |  |  |  |
| `component` |  |  |  |  | (at least one; the component follows from the occurrence or the body) |
| `computed` |  |  |  |  | (also the computed values) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F2.b0",
  "computed": true,
  "query": "property_sets"
}
```

## Result

`levels`, the given ones most specific first: `level` (`body`, `occurrence`, `component`), `owner`, `name`, an occurrence's `component`, `sets`: `name`, `properties`: `set`, `key`, `type`, `base`, `value` (as stored), `text` (in the shown unit, `1.2 m`, written as [Property value formats](../topics/properties.md#property-value-formats) say; a value that refers to other values filled in, with `written`, the value as stored, and `missing` and `warning` where it names something that is not there), `edit_text` (where `text` is rounded or grouped), `unit`, `source`, `read_only` (computed), `inherited`, `overrides`, `edited`, `source_value` (the source's value as text, where it differs), `choices` (an own type's values as text), `standing` (true on a component's empty `Identity/Part number` and `Identity/Description` rows: listed while the component stores no property of that key in any set, never stored, not on the root, an occurrence or a body)

## Also described in

- [Properties › Values that refer to other values](../topics/properties.md#values-that-refer-to-other-values)
- [Properties › Property value formats](../topics/properties.md#property-value-formats)
- [Properties › Design properties](../topics/properties.md#design-properties)
- [Physical Properties › Volume, Area and Mass of a component](../topics/physical-properties.md#volume-area-and-mass-of-a-component)
- [Bills of Materials](../topics/bills-of-materials.md)
- [Print profiles › The Print property sets](../topics/print-profiles.md#the-print-property-sets)
- [BUILD: profile assemblies › Sources](../topics/build-profile-assemblies.md#sources)
