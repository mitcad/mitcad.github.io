# `property_forms`

Lists the design's property forms with their fields in order, and the text of a forms file with them that another design reads with import_property_forms.

A query of [Properties › Property forms](../topics/properties.md#property-forms). Asked as `{"query": "property_forms", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `names` |  |  |  | no | (optional: only these forms) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "names": [
    "Purchasing"
  ],
  "query": "property_forms"
}
```

## Result

`forms`: `name`, `fields` as saved; `file`: the text of a forms file with them (`{"format": "mitcad-property-forms", "version": 1, "forms": [...]}`; version 2 when a field has an editor other than `text`, `number`, `yes_no` and `choice`)

## Refusals and errors

- A field of one of these makes a property of that type when the owner has none (one of the same base it has keeps its type) and reads its value as `set_property` does: a number in the type's unit, a value with its unit (`359.6 mm`), or `{param:Name}` of a parameter that fits (an `area` field refuses a length parameter: `Face: the parameter is a length, not an area`).

## In the reference

A property form is a named, ordered list of fields that fills in typed properties ([Properties](../topics/properties.md)) the same way on every component: consistent keys, types and allowed values without typing them each time. Each field writes one property, named by its `set` and `key`, with an `editor`: `text` (kept as typed, leading zeros too), `number` (in the property's unit when it is a quantity), `yes_no`, or `choice` (one of its `choices`); or, the types Add Property offers, `integer`, `length`, `area`, `volume`, `mass`, `angle`, `date`, or `own_type` with the design's own type in `own_type`. A field of one of these makes a property of that type when the owner has none (one of the same base it has keeps its type) and reads its value as `set_property` does: a number in the type's unit, a value with its unit (`359.6 mm`), or `{param:Name}` of a parameter that fits (an `area` field refuses a length parameter: `Face: the parameter is a length, not an area`). A `number` field on an existing length still writes the length. A field may have a `label` (shown instead of the key), a `default` (shown when the owner has no value yet) and be `required`. The design keeps its forms (file field `property_forms`, in the order they were saved); a forms file takes them to another design. A forms file is written as version 2 when a field has an editor other than `text`, `number`, `yes_no` and `choice`, else as version 1 (older MitCad versions read it as before); files of both versions are read.

## Also described in

- [Properties › Property forms](../topics/properties.md#property-forms)
