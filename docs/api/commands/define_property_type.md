# `define_property_type`

Defines an own property type.

A command of [Properties](../topics/properties.md). Run as `{"cmd": "define_property_type", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `base` | one of `text`, `integer`, `number`, `length`, `area`, `volume`, `mass`, `angle`, `boolean`, `date` |  |  | yes | The standard type it is based on |
| `name` | string |  |  | yes | Its name: not a standard type's |
| `default` | number or string or boolean | mm³ |  | no | Its default value: a JSON number of a quantity is canonical (mm, mm², mm³, kg, radians); text is read in the type's unit, else the design's, unless it names its own ("1.2 m", "500 g") |
| `description` | string |  |  | no | Its description |
| `unit` | string |  |  | no | A quantity's shown unit (m, deg, g); a number's label |
| `values` | array of number or string or boolean |  |  | no | The allowed values; a property of the type is then a choice |

## Example

```json
{
  "base": "text",
  "cmd": "define_property_type",
  "default": "matt",
  "name": "Finish",
  "values": [
    "matt",
    "gloss"
  ]
}
```

## Result

name.

`name`. Refused for a standard type's name, a name taken, a unit of another dimension, values not of the base, a default not among the values

## Refusals and errors

- Refused for a standard type's name, a name taken, a unit of another dimension, values not of the base, a default not among the values
