# `property_types`

Lists the property types, the standard ones and the design's, with their base types, units, defaults and uses.

A query of [Properties](../topics/properties.md). Asked as `{"query": "property_types", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "property_types"
}
```

## Result

`standard` (the standard types' names), `types`: `name`, `base`, `values` (`value`, `text`), `unit`, `default`, `description`, `uses`

## In the reference

The design file keeps the own types as `property_types` and the stored properties as `properties`, one entry per owner (`owner`, `sets`: `name`, `properties`: `key`, `type`, `value`, `source` unless `user`, `imported`, `unit`, `decimals`), only for owners the design has (a deleted component's are left out). Copies of components, and a design placed as a component, bring their components', occurrences' and bodies' properties (another design's root's become the new component's) with the own types they use. A component that `paste_new` copies as its bodies keeps them too, each body's on the body that stands for it, and its values refer to the same parameters.

## Also described in

- [Properties](../topics/properties.md)
