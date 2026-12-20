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

```json
{
  "name": "Purchasing",
  "owner": "C1",
  "query": "property_form"
}
```

## Result

`name`, `owner`, `fields`: each field's definition with `index`, `label` (the key when none is set), `required`, `value` (the value the owner shows, for `yes_no` true or false, a plain number without its label, a quantity with its unit; else the default; else null), `from` (`value`: the owner's own; `inherited`: its component's on an occurrence, or a library's; `default`; `empty`), `type` (the shown property's); a value that refers to others as written and a number shown rounded as its value, so that the form applied unchanged keeps them; an `own_type` field also `base` (its type's) and `values` (the texts of the values its type allows, when it lists them). With `values`, also `problems`: `field` (its index), `label`, `message`; empty when the values can be applied
