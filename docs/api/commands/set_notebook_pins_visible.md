# `set_notebook_pins_visible`

The eye of a component's Notebook: shows or hides its pins.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "set_notebook_pins_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `visible` | boolean |  |  | yes |  |
| `component` | string |  |  | no | The component whose Notebook it is (C2); left out: the root's |

## Example

```json
{
  "cmd": "set_notebook_pins_visible",
  "visible": false
}
```

## Result

changed.

`changed`
