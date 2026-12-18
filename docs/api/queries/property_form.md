# `property_form`

Gives a property form's fields filled in for a component, occurrence or body: its values, else the defaults; with values, the problems that keep them from being applied, by field.

A query of [Properties › Property forms](../topics/properties.md#property-forms). Asked as `{"query": "property_form", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  |  |  |
| `owner` |  |  |  |  |  |
| `values` |  |  |  | no | (optional, as `apply_property_form` takes them) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`name`, `owner`, `fields`: each field's definition with `index`, `label` (the key when none is set), `required`, `value` (the value the owner shows, for `yes_no` true or false, a plain number without its label, a quantity with its unit; else the default; else null), `from` (`value`: the owner's own; `inherited`: its component's on an occurrence, or a library's; `default`; `empty`), `type` (the shown property's). With `values`, also `problems`: `field` (its index), `label`, `message`; empty when the values can be applied
