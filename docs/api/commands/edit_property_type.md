# `edit_property_type`

Changes an own property type.

A command of [Properties](../topics/properties.md). Run as `{"cmd": "edit_property_type", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The type |
| `base` | one of `text`, `integer`, `number`, `length`, `area`, `volume`, `mass`, `angle`, `boolean`, `date` |  |  | no | Its base type, only while no property uses it |
| `default` | number or string or boolean or null |  |  | no | Its default; null removes it |
| `description` | string |  |  | no | Its description |
| `new_name` | string |  |  | no | Its new name; its properties follow |
| `unit` | string or null |  |  | no | Its unit; null removes it |
| `values` | array of number or string or boolean |  |  | no | The allowed values; each property's value must stay allowed |

## Example

```json
{
  "cmd": "edit_property_type",
  "default": null,
  "name": "Finish",
  "values": [
    "matt",
    "gloss",
    "satin"
  ]
}
```

## Result

name.

`name`
