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

The reference has no example of it.

## Result

`levels`, the given ones most specific first: `level` (`body`, `occurrence`, `component`), `owner`, `name`, an occurrence's `component`, `sets`: `name`, `properties`: `set`, `key`, `type`, `base`, `value` (as stored), `text` (in the shown unit, `1.2 m`; a value that refers to other values filled in, with `written`, the value as stored, and `missing` and `warning` where it names something that is not there), `unit`, `source`, `read_only` (computed), `inherited`, `overrides`, `edited`, `source_value` (the source's value as text, where it differs), `choices` (an own type's values as text), `standing` (true on a component's empty `Identity/Part number` and `Identity/Description` rows: listed while the component stores no property of that key in any set, never stored, not on the root, an occurrence or a body)

## Also described in

- [Property value formats](../topics/property-value-formats.md)
- [An assembly's Volume, Area and Mass as totals of its components](../topics/an-assemblys-volume-area-and-mass-as-totals-of-its-components.md)
- [Bill of Materials editing](../topics/bill-of-materials-editing.md)
- [Property values that refer to other values, and linked designs' properties](../topics/property-values-that-refer-to-other-values-and-linked-designs-properties.md)
- [BUILD: profile assemblies › Sources](../topics/build-profile-assemblies.md#sources)
- [Print profiles](../topics/print-profiles.md)
- [Design properties](../topics/design-properties.md)
