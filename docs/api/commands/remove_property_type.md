# `remove_property_type`

Removes an own property type.

A command of [Properties](../topics/properties.md). Run as `{"cmd": "remove_property_type", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The type |

## Example

```json
{
  "cmd": "remove_property_type",
  "name": "Finish"
}
```

## Result

converted (how many properties keep their values under its base type).

`converted`: how many properties keep their values under its base type

## Also described in

- [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md)
