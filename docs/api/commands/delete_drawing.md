# `delete_drawing`

Deletes a drawing (or a cut sheet).

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "delete_drawing", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |

## Example

```json
{
  "cmd": "delete_drawing",
  "drawing": "D1"
}
```

## Result

drawing.

undo step `Delete Drawing1`

## Also described in

- [Cut sheets](../topics/cut-sheets.md)
