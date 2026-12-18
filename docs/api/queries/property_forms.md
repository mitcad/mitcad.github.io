# `property_forms`

Lists the design's property forms with their fields in order, and the text of a forms file with them that another design reads with import_property_forms.

A query of [Properties › Property forms](../topics/properties.md#property-forms). Asked as `{"query": "property_forms", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `names` |  |  |  | no | (optional: only these forms) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`forms`: `name`, `fields` as saved; `file`: the text of a forms file with them (`{"format": "mitcad-property-forms", "version": 1, "forms": [...]}`)

## In the reference

A property form is a named, ordered list of fields that fills in typed properties ([Properties](../topics/properties.md)) the same way on every component: consistent keys, types and allowed values without typing them each time. Each field writes one property, named by its `set` and `key`, with an `editor`: `text` (kept as typed, leading zeros too), `number` (in the property's unit when it is a quantity), `yes_no`, or `choice` (one of its `choices`). A field may have a `label` (shown instead of the key), a `default` (shown when the owner has no value yet) and be `required`. The design keeps its forms (file field `property_forms`, in the order they were saved); a forms file takes them to another design.

## Also described in

- [Properties › Property forms](../topics/properties.md#property-forms)
