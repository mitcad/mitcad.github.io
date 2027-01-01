# `pin_page`

Pins a page to the model, or takes its pin away with a null target.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "pin_page", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The page (N3), as the notebook query lists it |
| `target` | object or null |  |  | yes | A component or an item of the model with a place; null: no pin |
| `shows` | one of `first_lines`, `title`, `pin` |  |  | no | What the pin shows; default first_lines |

## Example

```json
{
  "cmd": "pin_page",
  "id": "N1",
  "shows": "title",
  "target": {
    "item": {
      "feature": "F3"
    }
  }
}
```

```json
{
  "cmd": "pin_page",
  "id": "N1",
  "target": null
}
```

## Result

changed.

`changed`
