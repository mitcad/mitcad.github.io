# `remove_parameter_name`

Gives a named parameter its automatic name back, writing its value into the expressions that used the name.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "remove_parameter_name", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The parameter by its name |

## Example

```json
{
  "cmd": "remove_parameter_name",
  "name": "width"
}
```

## Result

name (the automatic name), rewritten.

`name`: its automatic name now (the next free `d<n>`), `rewritten`: the parameters whose expressions were rewritten ([Values](../topics/values.md))

## Also described in

- [Values](../topics/values.md)
