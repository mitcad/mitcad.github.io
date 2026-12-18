# `remove_property_form`

Removes a property form; the properties it filled in stay. One undo step.

A command of [Properties › Property forms](../topics/properties.md#property-forms). Run as `{"cmd": "remove_property_form", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The form |

## Example

```json
{
  "cmd": "remove_property_form",
  "name": "Purchasing"
}
```

## Result

`{}`; undo step `Remove Property Form <name>`. The properties it filled in stay
