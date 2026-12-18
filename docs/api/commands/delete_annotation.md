# `delete_annotation`

Deletes an annotation (name) or several (names).

A command of [Annotations › `delete_annotation`](../topics/annotations.md#delete_annotation). Run as `{"cmd": "delete_annotation", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | no | The annotation (measurement) by its name (Distance1) |
| `names` | array of string |  |  | no | Several annotations by their names |

## Example

```json
{
  "cmd": "delete_annotation",
  "name": "Distance1"
}
```

```json
{
  "cmd": "delete_annotation",
  "names": [
    "Distance1",
    "Note1"
  ]
}
```

## Result

one undo step `Delete Distance1` / `Delete 3 annotations`
